"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import { formatINR } from "@/lib/pricing";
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
} from "lucide-react";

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

const EXPENSE_CATEGORIES: { key: ExpenseCategory; label: string }[] = [
  { key: "salary", label: "Employee Salary" },
  { key: "rent", label: "Workshop / Office Rent" },
  { key: "utilities", label: "Electricity & Internet" },
  { key: "marketing", label: "Marketing & Ads" },
  { key: "logistics", label: "Packaging & Logistics" },
  { key: "other", label: "Other Overhead" },
];

export default function AdminPnlPage() {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const { showToast, confirmAction } = useFeedback();

  const [orders, setOrders] = useState<PnlOrderRow[]>([]);
  const [expenses, setExpenses] = useState<AdminExpense[]>([]);
  const [loading, setLoading] = useState(true);
  const [schemaMissing, setSchemaMissing] = useState(false);

  const [monthFilter, setMonthFilter] = useState<string>("all");

  // Add expense form
  const [expTitle, setExpTitle] = useState("");
  const [expCategory, setExpCategory] = useState<ExpenseCategory>("salary");
  const [expAmount, setExpAmount] = useState("");
  const [expDate, setExpDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [expNotes, setExpNotes] = useState("");
  const [savingExp, setSavingExp] = useState(false);

  // Per-order cost & refund inline drafts
  const [costDrafts, setCostDrafts] = useState<Record<number, string>>({});
  const [refundOrder, setRefundOrder] = useState<PnlOrderRow | null>(null);
  const [refundAmountInput, setRefundAmountInput] = useState("");
  const [refundReasonInput, setRefundReasonInput] = useState("");
  const [savingOrderId, setSavingOrderId] = useState<number | null>(null);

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

  const filteredOrders = useMemo(() => {
    if (monthFilter === "all") return orders;
    return orders.filter((o) => o.created_at?.startsWith(monthFilter));
  }, [orders, monthFilter]);

  const filteredExpenses = useMemo(() => {
    if (monthFilter === "all") return expenses;
    return expenses.filter((e) => e.expense_date?.startsWith(monthFilter));
  }, [expenses, monthFilter]);

  const summary = useMemo(() => {
    let grossRevenue = 0;
    let totalRefunds = 0;
    let totalCogs = 0;

    for (const o of filteredOrders) {
      const total = Number(o.total || 0);
      const isCancelled = (o.status || "").toLowerCase().includes("cancel");
      const explicitRefund = Number(o.refund_amount || 0);
      const effectiveRefund = explicitRefund > 0 ? explicitRefund : isCancelled ? total : 0;

      // Estimated fallback cost at 85% if admin hasn't entered exact supplier cost yet
      const effectiveCost =
        o.cost_price !== undefined && o.cost_price !== null
          ? Number(o.cost_price)
          : isCancelled
          ? 0
          : Math.round(total * 0.85);

      grossRevenue += total;
      totalRefunds += effectiveRefund;
      totalCogs += effectiveCost;
    }

    const netSales = grossRevenue - totalRefunds;
    const grossProfit = netSales - totalCogs;

    let salaryExpenses = 0;
    let rentExpenses = 0;
    let otherExpenses = 0;

    for (const exp of filteredExpenses) {
      const amt = Number(exp.amount || 0);
      if (exp.category === "salary") salaryExpenses += amt;
      else if (exp.category === "rent") rentExpenses += amt;
      else otherExpenses += amt;
    }

    const totalOpEx = salaryExpenses + rentExpenses + otherExpenses;
    const netProfit = grossProfit - totalOpEx;
    const marginPct = netSales > 0 ? Math.round((netProfit / netSales) * 1000) / 10 : 0;

    return {
      grossRevenue,
      totalRefunds,
      netSales,
      totalCogs,
      grossProfit,
      salaryExpenses,
      rentExpenses,
      otherExpenses,
      totalOpEx,
      netProfit,
      marginPct,
    };
  }, [filteredOrders, filteredExpenses]);

  async function handleAddExpense(e: React.FormEvent) {
    e.preventDefault();
    if (!expTitle.trim() || !expAmount || Number(expAmount) <= 0) {
      showToast("Enter an expense title and positive amount.", "error");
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
    showToast("Operating expense recorded.", "success");
    fetchLedger();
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

    setSavingOrderId(order.id);
    const { error } = await supabase
      .from("orders")
      .update({ cost_price: Math.round(parsed) })
      .eq("id", order.id);
    setSavingOrderId(null);

    if (error) {
      showToast("Could not update order cost (check SQL migration): " + error.message, "error");
      return;
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, cost_price: Math.round(parsed) } : o))
    );
    showToast(`Order #${order.id} cost saved.`, "success");
  }

  async function handleApplyRefund() {
    if (!refundOrder) return;
    const amt = Math.max(0, Math.round(Number(refundAmountInput || 0)));
    setSavingOrderId(refundOrder.id);

    const isFullRefund = amt >= refundOrder.total;
    const payload: Record<string, unknown> = {
      refund_amount: amt,
      refund_reason: refundReasonInput.trim() || null,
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
        ? `Refund of ${formatINR(amt)} deducted from Order #${refundOrder.id} profit.`
        : `Refund cleared for Order #${refundOrder.id}.`,
      "success"
    );
    setRefundOrder(null);
    fetchLedger();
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
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Admin Command Center
            </Link>
            <div className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
              <DollarSign className="h-3.5 w-3.5" />
              <span>Admin Private Ledger (Hidden from Customers)</span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-black text-white">
              Profit &amp; Loss Statement
            </h1>
            <p className="mt-1 text-xs text-zinc-400">
              Net Profit = (Order Revenue − Refunds Issued − Order Cost) − (Employee Salaries + Rent + Overheads)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white outline-none focus:border-red-500"
            >
              <option value="all">All Time</option>
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={fetchLedger}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white hover:border-zinc-700 disabled:opacity-50"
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
                Run <code className="font-mono text-amber-300">supabase/migrations/20261202_pnl_mrp_case_and_pcpp_schema.sql</code> in your Supabase Dashboard → SQL Editor to enable persisting salaries, rent, per-order cost overrides, and refund deductions.
              </span>
            </div>
          </div>
        )}

        {/* Executive KPI Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Gross Revenue
            </span>
            <p className="mt-1.5 text-xl sm:text-2xl font-black text-white">
              {formatINR(summary.grossRevenue)}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400">
              {filteredOrders.length} orders
            </p>
          </div>

          <div className="rounded-2xl border border-red-900/40 bg-red-950/15 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">
              Refunds Deducted
            </span>
            <p className="mt-1.5 text-xl sm:text-2xl font-black text-red-400">
              -{formatINR(summary.totalRefunds)}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400">
              Net Sales: {formatINR(summary.netSales)}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Hardware / COGS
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
              Salaries, Rent &amp; OpEx
            </span>
            <p className="mt-1.5 text-xl sm:text-2xl font-black text-orange-400">
              -{formatINR(summary.totalOpEx)}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400 truncate">
              Sal: {formatINR(summary.salaryExpenses)} • Rent: {formatINR(summary.rentExpenses)}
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
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Net Profit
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
              Net Margin: <strong>{summary.marginPct}%</strong>
            </p>
          </div>
        </div>

        {/* Two-Column Split: Operating Expenses + Per-Order Profit & Refunds */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5 Cols: Employee Salaries, Rent & Operating Expenses */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-red-500" />
                  Operating Expenses (Salaries &amp; Rent)
                </h2>
                <span className="text-xs font-bold text-orange-400">
                  {formatINR(summary.totalOpEx)}
                </span>
              </div>

              {/* Add Expense Form */}
              <form onSubmit={handleAddExpense} className="space-y-3 rounded-xl border border-zinc-800/80 bg-black/50 p-3.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={expTitle}
                    onChange={(e) => setExpTitle(e.target.value)}
                    placeholder="Title (e.g. Tech Salary, Lab Rent)"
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
                  placeholder="Optional notes (employee name, landlord, invoice ref)"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                />

                <button
                  type="submit"
                  disabled={savingExp}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2 text-xs font-bold text-white hover:bg-red-500 disabled:opacity-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {savingExp ? "Saving Expense..." : "Add Expense Entry"}
                </button>
              </form>

              {/* Expenses List */}
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {filteredExpenses.length === 0 ? (
                  <p className="py-6 text-center text-xs text-zinc-500">
                    No operating expenses recorded for this period.
                  </p>
                ) : (
                  filteredExpenses.map((exp) => (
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
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-orange-400">
                          -{formatINR(exp.amount)}
                        </span>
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

          {/* Right 7 Cols: Per-Order Profit & Refund Deduction Ledger */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-emerald-400" />
                  Order Profit &amp; Refund Ledger
                </h2>
                <span className="text-[11px] text-zinc-400">
                  Edit cost per order or log customer refunds
                </span>
              </div>

              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {filteredOrders.length === 0 ? (
                  <p className="py-10 text-center text-xs text-zinc-500">
                    No orders found for this period.
                  </p>
                ) : (
                  filteredOrders.map((order) => {
                    const isCancelled = (order.status || "").toLowerCase().includes("cancel");
                    const refundAmt =
                      Number(order.refund_amount || 0) > 0
                        ? Number(order.refund_amount || 0)
                        : isCancelled
                        ? order.total
                        : 0;
                    const costVal =
                      order.cost_price !== undefined && order.cost_price !== null
                        ? Number(order.cost_price)
                        : isCancelled
                        ? 0
                        : Math.round(order.total * 0.85);
                    const netOrderProfit = order.total - refundAmt - costVal;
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
                            <span className="block text-[10px] text-zinc-500">Refunded</span>
                            <strong className={refundAmt > 0 ? "text-red-400" : "text-zinc-400"}>
                              -{formatINR(refundAmt)}
                            </strong>
                          </div>

                          <div>
                            <span className="block text-[10px] text-zinc-500">
                              Cost (COGS) {order.cost_price == null && !isCancelled ? "(Est. 85%)" : ""}
                            </span>
                            <div className="flex items-center gap-1 mt-0.5">
                              <input
                                type="number"
                                min="0"
                                value={draftCost}
                                onChange={(e) =>
                                  setCostDrafts((prev) => ({ ...prev, [order.id]: e.target.value }))
                                }
                                className="w-24 rounded-lg border border-zinc-700 bg-black px-2 py-1 text-xs text-white outline-none focus:border-red-500"
                              />
                              <button
                                type="button"
                                disabled={savingOrderId === order.id}
                                onClick={() => handleSaveOrderCost(order)}
                                className="rounded-lg bg-zinc-800 px-2 py-1 text-[10px] font-bold text-white hover:bg-zinc-700"
                              >
                                Save
                              </button>
                            </div>
                          </div>

                          <div className="text-left sm:text-right">
                            <span className="block text-[10px] text-zinc-500">Order Profit</span>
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
                            {order.refund_reason ? `Refund note: ${order.refund_reason}` : "No refund logged"}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setRefundOrder(order);
                              setRefundAmountInput(String(refundAmt || order.total));
                              setRefundReasonInput(order.refund_reason || "");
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
        </div>
      </main>

      {/* Refund Modal */}
      {refundOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white">
              Log Refund for Order #{refundOrder.id}
            </h3>
            <p className="text-xs text-zinc-400">
              Order Total: <strong className="text-white">{formatINR(refundOrder.total)}</strong>.
              Any refund amount entered here is subtracted directly from Net Revenue &amp; Net Profit.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                  Refund Amount (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={refundAmountInput}
                  onChange={(e) => setRefundAmountInput(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-3 py-2 text-xs text-white outline-none focus:border-red-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                  Reason / Note
                </label>
                <input
                  type="text"
                  value={refundReasonInput}
                  onChange={(e) => setRefundReasonInput(e.target.value)}
                  placeholder="e.g. Full cancellation refund / partial goodwill credit"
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
