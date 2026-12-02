"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import { formatINR } from "@/lib/pricing";
import {
  downloadPnlPdf,
  extractGatewayFee,
  injectGatewayFeeTag,
  PnlPdfReportType,
  resolveOrderFinancials,
  stripGatewayFeeTag,
} from "@/lib/pnl-pdf";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  DollarSign,
  RotateCcw,
  Users,
  Building2,
  Plus,
  Trash2,
  Lock,
  RefreshCw,
  AlertTriangle,
  Receipt,
  Search,
  Copy,
  Check,
  FileDown,
  ChevronDown,
} from "lucide-react";

const PDF_REPORT_OPTIONS: {
  type: PnlPdfReportType;
  label: string;
  description: string;
}[] = [
  {
    type: "all",
    label: "Complete P&L (Everything)",
    description: "Revenue, refunds, COGS, expenses & net profit",
  },
  {
    type: "profits",
    label: "All Profits",
    description: "Gross profit, net profit & order margins",
  },
  {
    type: "expenses",
    label: "All Expenses",
    description: "Salaries, rent, utilities, ads & overheads",
  },
  {
    type: "revenue",
    label: "All Gross Revenue",
    description: "Gross sales, average order value & orders",
  },
  {
    type: "refunds",
    label: "All Refunds",
    description: "Refunded/cancelled orders & deductions",
  },
];

const supabase = createClient();

interface PnlOrderRow {
  id: number;
  total: number;
  status: string;
  customer_name: string | null;
  created_at: string;
  cost_price?: number | null;
  refund_amount?: number | null;
  refund_reason?: string | null;
  refunded_at?: string | null;
}

type ExpenseCategory = "salary" | "rent" | "utilities" | "marketing" | "logistics" | "other";

interface AdminExpense {
  id: number;
  title: string;
  category: ExpenseCategory;
  amount: number;
  expense_date: string;
  notes: string | null;
  created_at: string;
}

const EXPENSE_CATEGORIES: { key: ExpenseCategory; label: string; defaultTitle: string }[] = [
  { key: "salary", label: "Staff Salary", defaultTitle: "Technician Salary" },
  { key: "rent", label: "Workshop Rent", defaultTitle: "Workshop / Office Rent" },
  { key: "utilities", label: "Utilities & Internet", defaultTitle: "Electricity & Fiber Internet" },
  { key: "marketing", label: "Marketing & Ads", defaultTitle: "Ad Spend" },
  { key: "logistics", label: "Packaging & Shipping", defaultTitle: "Courier & Packaging" },
  { key: "other", label: "Other Overhead", defaultTitle: "Misc Overhead" },
];

/** Format "YYYY-MM" into readable "Month YYYY" label. */
function formatMonthLabel(ym: string): string {
  const [y, m] = ym.split("-");
  const date = new Date(Number(y), Number(m) - 1, 1);
  if (Number.isNaN(date.getTime())) return ym;
  return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

export default function AdminPnlPage() {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const { showToast, confirmAction } = useFeedback();

  const [orders, setOrders] = useState<PnlOrderRow[]>([]);
  const [expenses, setExpenses] = useState<AdminExpense[]>([]);
  const [loading, setLoading] = useState(true);
  const [schemaMissing, setSchemaMissing] = useState(false);

  const [monthFilter, setMonthFilter] = useState<string>("all");
  const [gatewayFeePct, setGatewayFeePct] = useState<number>(2.36);
  const [expCategoryFilter, setExpCategoryFilter] = useState<"all" | ExpenseCategory>("all");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderTab, setOrderTab] = useState<"all" | "estimated" | "refunded">("all");

  // Add expense form
  const [expTitle, setExpTitle] = useState("");
  const [expCategory, setExpCategory] = useState<ExpenseCategory>("salary");
  const [expAmount, setExpAmount] = useState("");
  const [expDate, setExpDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [expNotes, setExpNotes] = useState("");
  const [savingExp, setSavingExp] = useState(false);
  const expAmountRef = useRef<HTMLInputElement | null>(null);

  // Per-order cost & refund inline drafts
  const [costDrafts, setCostDrafts] = useState<Record<number, string>>({});
  const [refundOrder, setRefundOrder] = useState<PnlOrderRow | null>(null);
  const [refundAmountInput, setRefundAmountInput] = useState("");
  const [refundGatewayFeeInput, setRefundGatewayFeeInput] = useState("");
  const [refundReasonInput, setRefundReasonInput] = useState("");
  const [savingOrderId, setSavingOrderId] = useState<number | null>(null);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const [pdfMenuOpen, setPdfMenuOpen] = useState(false);
  const pdfMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!pdfMenuOpen) return;
    function handleOutside(e: MouseEvent) {
      if (pdfMenuRef.current && !pdfMenuRef.current.contains(e.target as Node)) {
        setPdfMenuOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setPdfMenuOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [pdfMenuOpen]);

  async function fetchLedger() {
    setLoading(true);
    let hasMigrationGap = false;

    const { data: orderData, error: orderErr } = await supabase
      .from("orders")
      .select("id, total, status, customer_name, created_at, cost_price, refund_amount, refund_reason, refunded_at")
      .order("created_at", { ascending: false });

    if (orderErr) {
      hasMigrationGap = true;
      const { data: fallbackOrders } = await supabase
        .from("orders")
        .select("id, total, status, customer_name, created_at")
        .order("created_at", { ascending: false });
      setOrders((fallbackOrders ?? []) as PnlOrderRow[]);
    } else {
      setOrders((orderData ?? []) as PnlOrderRow[]);
    }

    const { data: expData, error: expErr } = await supabase
      .from("admin_expenses")
      .select("*")
      .order("expense_date", { ascending: false });

    if (expErr) {
      hasMigrationGap = true;
      setExpenses([]);
    } else {
      setExpenses((expData ?? []) as AdminExpense[]);
    }

    setSchemaMissing(hasMigrationGap);
    setLoading(false);
  }

  useEffect(() => {
    if (authLoading || !user || !isAdmin) return;
    Promise.resolve().then(() => {
      void fetchLedger();
    });
  }, [authLoading, user, isAdmin]);

  const currentMonthKey = useMemo(() => new Date().toISOString().slice(0, 7), []);
  const lastMonthKey = useMemo(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().slice(0, 7);
  }, []);

  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    for (const o of orders) {
      if (o.created_at) months.add(o.created_at.slice(0, 7));
    }
    for (const e of expenses) {
      if (e.expense_date) months.add(e.expense_date.slice(0, 7));
    }
    return [...months].sort().reverse();
  }, [orders, expenses]);

  const periodOrders = useMemo(() => {
    if (monthFilter === "all") return orders;
    return orders.filter((o) => o.created_at?.startsWith(monthFilter));
  }, [orders, monthFilter]);

  const periodExpenses = useMemo(() => {
    if (monthFilter === "all") return expenses;
    return expenses.filter((e) => e.expense_date?.startsWith(monthFilter));
  }, [expenses, monthFilter]);

  const visibleExpenses = useMemo(() => {
    if (expCategoryFilter === "all") return periodExpenses;
    return periodExpenses.filter((e) => e.category === expCategoryFilter);
  }, [periodExpenses, expCategoryFilter]);

  const visibleOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return periodOrders.filter((o) => {
      const fin = resolveOrderFinancials(o, gatewayFeePct);
      const hasRefund = fin.refundAmt > 0;
      const isEstimated = fin.isEstimatedCost;

      if (orderTab === "estimated" && !isEstimated) return false;
      if (orderTab === "refunded" && !hasRefund) return false;

      if (q) {
        const matchId = String(o.id).includes(q);
        const matchCustomer = (o.customer_name || "").toLowerCase().includes(q);
        const matchStatus = (o.status || "").toLowerCase().includes(q);
        if (!matchId && !matchCustomer && !matchStatus) return false;
      }
      return true;
    });
  }, [periodOrders, orderTab, orderSearch, gatewayFeePct]);

  const summary = useMemo(() => {
    let grossRevenue = 0;
    let totalRefunds = 0;
    let totalGatewayFees = 0;
    let totalCogs = 0;
    let estimatedOrderCount = 0;

    for (const o of periodOrders) {
      const total = Number(o.total || 0);
      const fin = resolveOrderFinancials(o, gatewayFeePct);
      if (fin.isEstimatedCost) estimatedOrderCount++;

      grossRevenue += total;
      totalRefunds += fin.refundAmt;
      totalGatewayFees += fin.gatewayFeeLoss;
      totalCogs += fin.costVal;
    }

    const netSales = grossRevenue - totalRefunds;
    const grossProfit = netSales - totalCogs;

    let salaryExpenses = 0;
    let rentExpenses = 0;
    let otherExpenses = 0;

    for (const exp of periodExpenses) {
      const amt = Number(exp.amount || 0);
      if (exp.category === "salary") salaryExpenses += amt;
      else if (exp.category === "rent") rentExpenses += amt;
      else otherExpenses += amt;
    }

    const totalOpEx = salaryExpenses + rentExpenses + otherExpenses;
    const netProfit = grossProfit - totalGatewayFees - totalOpEx;
    const marginPct = netSales > 0 ? Math.round((netProfit / netSales) * 1000) / 10 : 0;

    return {
      grossRevenue,
      totalRefunds,
      totalGatewayFees,
      netSales,
      totalCogs,
      grossProfit,
      salaryExpenses,
      rentExpenses,
      otherExpenses,
      totalOpEx,
      netProfit,
      marginPct,
      estimatedOrderCount,
    };
  }, [periodOrders, periodExpenses, gatewayFeePct]);

  function applyQuickPreset(preset: { key: ExpenseCategory; defaultTitle: string }) {
    setExpCategory(preset.key);
    setExpTitle(preset.defaultTitle);
    setTimeout(() => expAmountRef.current?.focus(), 0);
  }

  async function handleAddExpense(e: React.FormEvent) {
    e.preventDefault();
    if (!expTitle.trim() || !expAmount || Number(expAmount) <= 0) {
      showToast("Enter a title and an amount greater than 0.", "error");
      return;
    }

    setSavingExp(true);
    const { error } = await supabase.from("admin_expenses").insert({
      title: expTitle.trim(),
      category: expCategory,
      amount: Math.round(Number(expAmount)),
      expense_date: expDate,
      notes: expNotes.trim() || null,
    });
    setSavingExp(false);

    if (error) {
      showToast("Could not add expense: " + error.message, "error");
      return;
    }

    setExpTitle("");
    setExpAmount("");
    setExpNotes("");
    showToast("Expense saved.", "success");
    fetchLedger();
  }

  function handleDuplicateExpenseToForm(exp: AdminExpense) {
    setExpTitle(exp.title);
    setExpCategory(exp.category);
    setExpAmount(String(exp.amount));
    setExpDate(new Date().toISOString().slice(0, 10));
    setExpNotes(exp.notes || "");
    showToast(`Loaded "${exp.title}" into form — click Add Expense to repeat for today.`, "info");
    setTimeout(() => expAmountRef.current?.focus(), 0);
  }

  async function handleDeleteExpense(id: number, title: string) {
    const ok = await confirmAction({
      title: "Delete Expense Entry",
      message: `Remove "${title}" from the P&L ledger?`,
      confirmLabel: "Delete",
      dangerous: true,
    });
    if (!ok) return;

    const { error } = await supabase.from("admin_expenses").delete().eq("id", id);
    if (error) {
      showToast("Failed to delete expense: " + error.message, "error");
      return;
    }
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    showToast("Expense removed.", "info");
  }

  async function handleSaveOrderCost(order: PnlOrderRow) {
    const raw = costDrafts[order.id];
    const parsed = raw === undefined ? order.cost_price ?? Math.round(order.total * 0.85) : Number(raw);
    if (isNaN(parsed) || parsed < 0) {
      showToast("Enter a valid non-negative hardware cost.", "error");
      return;
    }

    const rounded = Math.round(parsed);
    setSavingOrderId(order.id);
    const { error } = await supabase
      .from("orders")
      .update({ cost_price: rounded })
      .eq("id", order.id);
    setSavingOrderId(null);

    if (error) {
      showToast("Could not update order cost: " + error.message, "error");
      return;
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, cost_price: rounded } : o))
    );
    setCostDrafts((prev) => {
      const next = { ...prev };
      delete next[order.id];
      return next;
    });
    showToast(`Order #${order.id} cost saved (${formatINR(rounded)}).`, "success");
  }

  async function handleApplyRefund() {
    if (!refundOrder) return;
    const amt = Math.max(0, Math.round(Number(refundAmountInput || 0)));
    const parsedFee =
      refundGatewayFeeInput.trim() === ""
        ? null
        : Math.max(0, Math.round(Number(refundGatewayFeeInput)));
    const encodedReason = injectGatewayFeeTag(refundReasonInput, amt > 0 ? parsedFee : null);

    setSavingOrderId(refundOrder.id);

    const isFullRefund = amt >= refundOrder.total;
    const payload: Record<string, unknown> = {
      refund_amount: amt,
      refund_reason: encodedReason || null,
      refunded_at: amt > 0 ? new Date().toISOString() : null,
    };
    if (isFullRefund) {
      payload.status = "Refunded";
    }

    const { error } = await supabase
      .from("orders")
      .update(payload)
      .eq("id", refundOrder.id);

    setSavingOrderId(null);

    if (error) {
      showToast("Could not record refund: " + error.message, "error");
      return;
    }

    showToast(
      amt > 0
        ? `Refund (${formatINR(amt)}) & gateway fee loss logged for Order #${refundOrder.id}.`
        : `Refund cleared for Order #${refundOrder.id}.`,
      "success"
    );
    setRefundOrder(null);
    fetchLedger();
  }

  /** Build and download the selected accountant PDF report for the current month / period. */
  async function handleDownloadPdf(reportType: PnlPdfReportType) {
    setPdfMenuOpen(false);
    setGeneratingPdf(true);
    try {
      const periodLabel = monthFilter === "all" ? "All Time" : formatMonthLabel(monthFilter);
      await downloadPnlPdf({
        reportType,
        periodLabel,
        fileSlug: monthFilter,
        gatewayFeePct,
        summary,
        expenses: periodExpenses,
        orders: periodOrders,
      });
      const chosen = PDF_REPORT_OPTIONS.find((opt) => opt.type === reportType)?.label || "PDF";
      showToast(`Downloaded ${chosen} (${periodLabel}).`, "success");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to generate PDF";
      showToast("Could not generate PDF: " + msg, "error");
    } finally {
      setGeneratingPdf(false);
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="mx-auto max-w-6xl px-6 py-20 text-center text-sm text-zinc-400">
          Verifying admin credentials...
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="mx-auto max-w-md px-6 py-24 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-white">Admin Access Only</h1>
          <p className="mt-2 text-xs text-zinc-400">
            Financial Profit &amp; Loss ledgers are strictly restricted to Zen PCs administrators.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-500"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-6">
        {/* Header & Quick Period Controls */}
        <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Admin Panel
            </Link>
            <div className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
              <DollarSign className="h-3.5 w-3.5" />
              <span>Admin Private Ledger</span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-black text-white">
              Profit &amp; Loss
            </h1>
            <p className="mt-1 text-xs text-zinc-400">
              Simple breakdown: <strong className="text-zinc-200">Money In</strong> minus{" "}
              <strong className="text-red-400">Refunds</strong>,{" "}
              <strong className="text-amber-400">Part Costs</strong>, and{" "}
              <strong className="text-orange-400">Expenses</strong> = Your{" "}
              <strong className="text-emerald-400">Net Profit</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 1-click period buttons */}
            <div className="flex items-center rounded-xl border border-zinc-800 bg-zinc-950 p-1 text-xs">
              <button
                type="button"
                onClick={() => setMonthFilter("all")}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  monthFilter === "all"
                    ? "bg-red-600 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                All Time
              </button>
              <button
                type="button"
                onClick={() => setMonthFilter(currentMonthKey)}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  monthFilter === currentMonthKey
                    ? "bg-red-600 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                This Month
              </button>
              <button
                type="button"
                onClick={() => setMonthFilter(lastMonthKey)}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  monthFilter === lastMonthKey
                    ? "bg-red-600 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Last Month
              </button>
            </div>

            {availableMonths.length > 0 && (
              <select
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
                aria-label="Filter by month"
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-red-500"
              >
                <option value="all">Pick Month: All Time</option>
                {availableMonths.map((m) => (
                  <option key={m} value={m}>
                    {formatMonthLabel(m)}
                  </option>
                ))}
              </select>
            )}

            <div ref={pdfMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setPdfMenuOpen((prev) => !prev)}
                disabled={loading || generatingPdf}
                aria-expanded={pdfMenuOpen}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-red-950/40 transition hover:bg-red-500 disabled:opacity-50"
              >
                <FileDown className="h-3.5 w-3.5" />
                {generatingPdf ? "Creating PDF..." : "Download PDF"}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${pdfMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {pdfMenuOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-72 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-1.5 shadow-2xl">
                  <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Choose PDF Report ({monthFilter === "all" ? "All Time" : formatMonthLabel(monthFilter)})
                  </div>
                  {PDF_REPORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.type}
                      type="button"
                      onClick={() => handleDownloadPdf(opt.type)}
                      className="flex w-full flex-col rounded-xl px-3 py-2 text-left transition hover:bg-zinc-900"
                    >
                      <span className="text-xs font-bold text-white">{opt.label}</span>
                      <span className="text-[10px] text-zinc-400">{opt.description}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={fetchLedger}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white hover:border-zinc-600 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Schema Setup Notice if SQL not run yet */}
        {schemaMissing && (
          <div className="rounded-2xl border border-amber-500/40 bg-amber-950/20 p-4 text-xs text-amber-200 flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <strong className="block text-amber-300">
                Database Migration Required for Expenses &amp; Refund Columns
              </strong>
              <span className="mt-1 block text-zinc-300">
                Run <code className="font-mono text-amber-300">supabase/migrations/20261202_pnl_mrp_case_and_pcpp_schema.sql</code> in Supabase SQL Editor to enable saving salaries, rent, order costs, and refunds.
              </span>
            </div>
          </div>
        )}

        {/* Executive KPI Summary Flow */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              1. Money In (Sales)
            </span>
            <p className="mt-1.5 text-xl sm:text-2xl font-black text-white">
              {formatINR(summary.grossRevenue)}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400">
              {periodOrders.length} orders
            </p>
          </div>

          <div className="rounded-2xl border border-red-900/40 bg-red-950/15 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">
              2. Refunds &amp; Gateway Loss
            </span>
            <p className="mt-1.5 text-xl sm:text-2xl font-black text-red-400">
              -{formatINR(summary.totalRefunds + summary.totalGatewayFees)}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400 truncate">
              Refunds: {formatINR(summary.totalRefunds)} • Fee Lost: {formatINR(summary.totalGatewayFees)}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              3. Hardware Cost
            </span>
            <p className="mt-1.5 text-xl sm:text-2xl font-black text-amber-400">
              -{formatINR(summary.totalCogs)}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400">
              Gross Profit: {formatINR(summary.grossProfit)}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              4. Expenses (OpEx)
            </span>
            <p className="mt-1.5 text-xl sm:text-2xl font-black text-orange-400">
              -{formatINR(summary.totalOpEx)}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400 truncate">
              Salaries {formatINR(summary.salaryExpenses)} • Rent {formatINR(summary.rentExpenses)}
            </p>
          </div>

          <div
            className={`col-span-2 lg:col-span-1 rounded-2xl border p-4 ${
              summary.netProfit >= 0
                ? "border-emerald-500/40 bg-emerald-950/20"
                : "border-red-500/40 bg-red-950/25"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-300">
                5. Take-Home Profit
              </span>
              {summary.netProfit >= 0 ? (
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-400" />
              )}
            </div>
            <p
              className={`mt-1.5 text-xl sm:text-2xl font-black ${
                summary.netProfit >= 0 ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {summary.netProfit < 0 ? "-" : ""}
              {formatINR(Math.abs(summary.netProfit))}
            </p>
            <p className="mt-1 text-[11px] text-zinc-300">
              Margin: <strong>{summary.marginPct}%</strong>
            </p>
          </div>
        </div>

        {/* Razorpay Non-Refundable Gateway Fee Bar */}
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-zinc-400">
            <strong className="text-white">Razorpay Fee Loss on Refunds:</strong> Razorpay keeps ~2% + 18% GST (
            <strong className="text-red-400">2.36%</strong>) when you refund 100% — deducted automatically from Net Profit below.
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: "2.36% (2% + GST)", pct: 2.36 },
              { label: "2.0%", pct: 2 },
              { label: "3.54% (Intl/Corp)", pct: 3.54 },
              { label: "0% (UPI / Bank)", pct: 0 },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setGatewayFeePct(opt.pct)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  gatewayFeePct === opt.pct
                    ? "bg-red-600 text-white"
                    : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
            <div className="flex items-center gap-1 pl-1">
              <input
                type="number"
                step="0.01"
                min="0"
                max="15"
                value={gatewayFeePct}
                onChange={(e) => setGatewayFeePct(Math.max(0, Number(e.target.value) || 0))}
                aria-label="Custom gateway fee percentage"
                className="w-16 rounded-lg border border-zinc-700 bg-black px-2 py-1 text-center text-[11px] font-bold text-white outline-none focus:border-red-500"
              />
              <span className="text-[11px] text-zinc-500">%</span>
            </div>
          </div>
        </div>

        {/* Two-Column Split: Operating Expenses + Per-Order Profit & Refunds */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5 Cols: Expenses */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-red-500" />
                  Expenses (Salaries, Rent &amp; Bills)
                </h2>
                <span className="text-xs font-bold text-orange-400">
                  {formatINR(summary.totalOpEx)}
                </span>
              </div>

              {/* 1-Click Quick Presets */}
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
                  Quick Fill Expense
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {EXPENSE_CATEGORIES.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => applyQuickPreset(preset)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                        expCategory === preset.key && expTitle === preset.defaultTitle
                          ? "border-red-500 bg-red-600/20 text-white"
                          : "border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-600 hover:text-white"
                      }`}
                    >
                      + {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add Expense Form */}
              <form onSubmit={handleAddExpense} className="space-y-3 rounded-xl border border-zinc-800/80 bg-black/50 p-3.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={expTitle}
                    onChange={(e) => setExpTitle(e.target.value)}
                    placeholder="What was paid? (e.g. Tech Salary)"
                    className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                  />
                  <select
                    value={expCategory}
                    onChange={(e) => setExpCategory(e.target.value as ExpenseCategory)}
                    className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white outline-none focus:border-red-500"
                  >
                    {EXPENSE_CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    ref={expAmountRef}
                    type="number"
                    min="1"
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                    placeholder="Amount (₹)"
                    className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                  />
                  <input
                    type="date"
                    value={expDate}
                    onChange={(e) => setExpDate(e.target.value)}
                    className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white outline-none focus:border-red-500"
                  />
                </div>

                <input
                  type="text"
                  value={expNotes}
                  onChange={(e) => setExpNotes(e.target.value)}
                  placeholder="Optional note (staff name, month, invoice #)"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                />

                <button
                  type="submit"
                  disabled={savingExp}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2 text-xs font-bold text-white hover:bg-red-500 disabled:opacity-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {savingExp ? "Saving..." : "Add Expense"}
                </button>
              </form>

              {/* Expense Category Filter Pills */}
              {periodExpenses.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setExpCategoryFilter("all")}
                    className={`rounded-lg px-2.5 py-1 text-[10px] font-bold transition ${
                      expCategoryFilter === "all"
                        ? "bg-red-600 text-white"
                        : "bg-zinc-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    All ({periodExpenses.length})
                  </button>
                  {EXPENSE_CATEGORIES.map((c) => {
                    const cnt = periodExpenses.filter((e) => e.category === c.key).length;
                    if (cnt === 0) return null;
                    return (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => setExpCategoryFilter(c.key)}
                        className={`rounded-lg px-2.5 py-1 text-[10px] font-bold transition ${
                          expCategoryFilter === c.key
                            ? "bg-red-600 text-white"
                            : "bg-zinc-900 text-zinc-400 hover:text-white"
                        }`}
                      >
                        {c.label} ({cnt})
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Expenses List */}
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {visibleExpenses.length === 0 ? (
                  <p className="py-6 text-center text-xs text-zinc-500">
                    No expenses logged yet. Use Quick Fill above to log salaries or rent in seconds.
                  </p>
                ) : (
                  visibleExpenses.map((exp) => (
                    <div
                      key={exp.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white truncate">{exp.title}</span>
                          <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold uppercase text-zinc-300">
                            {exp.category}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-zinc-500">
                          {exp.expense_date}
                          {exp.notes ? ` • ${exp.notes}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-bold text-orange-400 mr-1">
                          -{formatINR(exp.amount)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDuplicateExpenseToForm(exp)}
                          title="Copy to form for today"
                          className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-white"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteExpense(exp.id, exp.title)}
                          aria-label={`Delete ${exp.title}`}
                          className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Per-Order Profit & Refund Ledger */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-emerald-400" />
                  Orders Profit &amp; Refunds
                </h2>
                <span className="text-[11px] text-zinc-400">
                  Update hardware cost (press Enter to save) or log refunds
                </span>
              </div>

              {/* Search & Quick Filter Tabs */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setOrderTab("all")}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                      orderTab === "all"
                        ? "bg-red-600 text-white"
                        : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    All ({periodOrders.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderTab("estimated")}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                      orderTab === "estimated"
                        ? "bg-amber-600 text-white"
                        : "border border-zinc-800 bg-zinc-900 text-amber-400 hover:text-white"
                    }`}
                  >
                    Needs Exact Cost ({summary.estimatedOrderCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderTab("refunded")}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                      orderTab === "refunded"
                        ? "bg-red-600 text-white"
                        : "border border-zinc-800 bg-zinc-900 text-red-400 hover:text-white"
                    }`}
                  >
                    Refunded / Cancelled
                  </button>
                </div>

                <div className="relative sm:w-56">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search order #, customer..."
                    className="w-full rounded-xl border border-zinc-800 bg-black py-1.5 pl-8 pr-3 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {visibleOrders.length === 0 ? (
                  <p className="py-10 text-center text-xs text-zinc-500">
                    No matching orders for this filter.
                  </p>
                ) : (
                  visibleOrders.map((order) => {
                    const {
                      refundAmt,
                      costVal,
                      gatewayFeeLoss,
                      profit: netOrderProfit,
                      isEstimatedCost,
                    } = resolveOrderFinancials(order, gatewayFeePct);
                    const cleanReason = stripGatewayFeeTag(order.refund_reason);
                    const orderNetSale = order.total - refundAmt;
                    const orderMarginPct =
                      orderNetSale > 0 ? Math.round((netOrderProfit / orderNetSale) * 100) : 0;
                    const isDirty = costDrafts[order.id] !== undefined && costDrafts[order.id] !== String(costVal);
                    const draftCost =
                      costDrafts[order.id] !== undefined ? costDrafts[order.id] : String(costVal);

                    return (
                      <div
                        key={order.id}
                        className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5 space-y-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-bold text-white">Order #{order.id}</span>
                            <span className="ml-2 text-zinc-400">
                              {order.customer_name || "Customer"}
                            </span>
                            <span className="ml-2 text-[11px] text-zinc-500">
                              • {new Date(order.created_at).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                              refundAmt > 0
                                ? "border-red-500/40 bg-red-950/30 text-red-400"
                                : "border-zinc-700 bg-zinc-900 text-zinc-300"
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 items-center pt-1">
                          <div>
                            <span className="block text-[10px] text-zinc-500">Selling Price</span>
                            <strong className="text-white">{formatINR(order.total)}</strong>
                          </div>

                          <div>
                            <span className="block text-[10px] text-zinc-500">
                              Refunded {gatewayFeeLoss > 0 ? `+ GW Fee` : ""}
                            </span>
                            <strong className={refundAmt > 0 ? "text-red-400" : "text-zinc-400"}>
                              -{formatINR(refundAmt)}
                            </strong>
                            {gatewayFeeLoss > 0 && (
                              <span className="block text-[10px] font-semibold text-red-400/90">
                                Fee lost: -{formatINR(gatewayFeeLoss)}
                              </span>
                            )}
                          </div>

                          <div>
                            <span className="block text-[10px] text-zinc-500">
                              Cost {isEstimatedCost ? "(Est. 85%)" : "(Exact)"}
                            </span>
                            <div className="flex items-center gap-1 mt-0.5">
                              <input
                                type="number"
                                min="0"
                                value={draftCost}
                                onChange={(e) =>
                                  setCostDrafts((prev) => ({ ...prev, [order.id]: e.target.value }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    void handleSaveOrderCost(order);
                                  }
                                }}
                                className="w-24 rounded-lg border border-zinc-700 bg-black px-2 py-1 text-xs text-white outline-none focus:border-red-500"
                              />
                              <button
                                type="button"
                                disabled={savingOrderId === order.id}
                                onClick={() => handleSaveOrderCost(order)}
                                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                                  isDirty
                                    ? "bg-emerald-600 text-white hover:bg-emerald-500"
                                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                                }`}
                              >
                                {!isDirty && order.cost_price != null && (
                                  <Check className="h-3 w-3 text-emerald-400" />
                                )}
                                {savingOrderId === order.id ? "…" : isDirty ? "Save" : "Saved"}
                              </button>
                            </div>
                          </div>

                          <div className="text-left sm:text-right">
                            <span className="block text-[10px] text-zinc-500">
                              Order Profit ({orderMarginPct}%)
                            </span>
                            <strong
                              className={`text-sm font-black ${
                                netOrderProfit >= 0 ? "text-emerald-400" : "text-red-400"
                              }`}
                            >
                              {netOrderProfit < 0 ? "-" : "+"}
                              {formatINR(Math.abs(netOrderProfit))}
                            </strong>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/60 pt-2">
                          <span className="text-[11px] text-zinc-500 truncate">
                            {cleanReason ? `Refund note: ${cleanReason}` : "No refund logged"}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const initialRefund = refundAmt || order.total;
                              const existingFee = extractGatewayFee(order.refund_reason);
                              setRefundOrder(order);
                              setRefundAmountInput(String(initialRefund));
                              setRefundGatewayFeeInput(
                                existingFee !== null
                                  ? String(existingFee)
                                  : String(Math.round(initialRefund * (gatewayFeePct / 100)))
                              );
                              setRefundReasonInput(cleanReason);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-950/20 px-2.5 py-1 text-[11px] font-bold text-red-300 hover:bg-red-950/40"
                          >
                            <RotateCcw className="h-3 w-3" />
                            {refundAmt > 0 ? "Edit Refund" : "Log Refund"}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown Strip */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-red-500" />
            <span>
              Salaries: <strong className="text-white">{formatINR(summary.salaryExpenses)}</strong>
            </span>
          </div>
          <div>
            Rent: <strong className="text-white">{formatINR(summary.rentExpenses)}</strong>
          </div>
          <div>
            Other Overheads: <strong className="text-white">{formatINR(summary.otherExpenses)}</strong>
          </div>
          <div>
            Total Refunds Deducted:{" "}
            <strong className="text-red-400">-{formatINR(summary.totalRefunds)}</strong>
          </div>
          <div>
            Razorpay Fee Loss:{" "}
            <strong className="text-red-400">-{formatINR(summary.totalGatewayFees)}</strong>
          </div>
        </div>
      </main>

      {/* Refund Modal with 1-Click Presets */}
      {refundOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">
              Log Refund for Order #{refundOrder.id}
            </h3>
            <p className="text-xs text-zinc-400">
              Order Total: <strong className="text-white">{formatINR(refundOrder.total)}</strong>.
              Pick a quick preset or enter custom refund + unrecovered gateway fee.
            </p>

            {/* Quick Refund Amount Presets */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const amt = refundOrder.total;
                  setRefundAmountInput(String(amt));
                  setRefundGatewayFeeInput(String(Math.round(amt * (gatewayFeePct / 100))));
                }}
                className="rounded-lg border border-red-500/30 bg-red-950/20 px-2.5 py-1 text-[11px] font-bold text-red-300 hover:bg-red-950/40"
              >
                Full Refund (100%)
              </button>
              <button
                type="button"
                onClick={() => {
                  const amt = Math.round(refundOrder.total * 0.5);
                  setRefundAmountInput(String(amt));
                  setRefundGatewayFeeInput(String(Math.round(amt * (gatewayFeePct / 100))));
                }}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-zinc-300 hover:text-white"
              >
                50% Partial
              </button>
              <button
                type="button"
                onClick={() => {
                  setRefundAmountInput("0");
                  setRefundGatewayFeeInput("0");
                  setRefundReasonInput("");
                }}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-zinc-400 hover:text-white"
              >
                Clear (₹0)
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                  Refund Amount Returned to Customer (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={refundAmountInput}
                  onChange={(e) => {
                    const nextAmt = e.target.value;
                    setRefundAmountInput(nextAmt);
                    const num = Math.max(0, Number(nextAmt) || 0);
                    setRefundGatewayFeeInput(String(Math.round(num * (gatewayFeePct / 100))));
                  }}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-3 py-2 text-xs text-white outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-red-400 mb-1">
                  Non-Refundable Gateway Fee Lost (Razorpay {gatewayFeePct}%, ₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={refundGatewayFeeInput}
                  onChange={(e) => setRefundGatewayFeeInput(e.target.value)}
                  placeholder="0 if UPI / bank transfer"
                  className="w-full rounded-xl border border-red-900/50 bg-black px-3 py-2 text-xs text-red-200 outline-none focus:border-red-500"
                />
                <span className="mt-1 block text-[10px] text-zinc-500">
                  Counted directly in Net Loss when Razorpay keeps the MDR/GST on refund.
                </span>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                  Reason / Note
                </label>
                <input
                  type="text"
                  value={refundReasonInput}
                  onChange={(e) => setRefundReasonInput(e.target.value)}
                  placeholder="e.g. Cancelled order / partial goodwill credit"
                  className="w-full rounded-xl border border-zinc-800 bg-black px-3 py-2 text-xs text-white outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setRefundOrder(null)}
                className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-zinc-800"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingOrderId === refundOrder.id}
                onClick={handleApplyRefund}
                className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-500 disabled:opacity-50"
              >
                {savingOrderId === refundOrder.id ? "Saving..." : "Apply Refund to P&L"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
