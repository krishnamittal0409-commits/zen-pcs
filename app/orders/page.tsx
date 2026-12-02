// app/orders/page.tsx
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BankTransferCard, { isBankTransferOrder } from "@/components/payments/BankTransferCard";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import {
  Package,
  Clock,
  CheckCircle2,
  Cpu,
  Truck,
  Wrench,
  ShieldCheck,
  ShieldAlert,
  Calendar,
  ArrowRight,
  ExternalLink,
  AlertTriangle,
  FileText,
  MessageSquare,
} from "lucide-react";
import { calculateWarrantyRecord } from "@/lib/warranty";
import { getOrderStageProgress, extractCustomOrderMessage } from "@/lib/order-pipeline";
import dynamic from "next/dynamic";

const InvoiceView = dynamic(() => import("@/components/invoice/InvoiceView"), { ssr: false });

const supabase = createClient();

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: number;
  total: number;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  customer_address?: string;
  created_at: string;
  items: OrderItem[];
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const BUILD_STAGES = [
  { key: "confirmed", label: "Confirmed", desc: "Parts Reserved", icon: CheckCircle2 },
  { key: "assembly", label: "Assembly", desc: "Cleanroom Wiring", icon: Wrench },
  { key: "burnin", label: "Stress Test", desc: "48h Thermal Run", icon: Cpu },
  { key: "transit", label: "Doorstep Transit", desc: "White-Glove Van", icon: Truck },
  { key: "completed", label: "Completed", desc: "Setup & Benchmarked", icon: ShieldCheck },
];

function getStageIcon(key: string) {
  switch (key) {
    case "confirmed":
      return CheckCircle2;
    case "assembly":
      return Wrench;
    case "burnin":
      return Cpu;
    case "shipped":
    case "transit":
      return Truck;
    case "completed":
    default:
      return ShieldCheck;
  }
}

function getStatusBadgeStyle(status: string = ""): string {
  const s = status.toLowerCase();
  if (s.includes("cancel")) {
    return "border-red-500/40 bg-red-950/40 text-red-400";
  }
  if (s.includes("complete") || s.includes("delivered")) {
    return "border-emerald-500/40 bg-emerald-950/50 text-emerald-400 shadow-sm shadow-emerald-950/30";
  }
  if (s.includes("transit") || s.includes("shipped")) {
    return "border-sky-500/40 bg-sky-950/40 text-sky-400";
  }
  if (s.includes("stress") || s.includes("test")) {
    return "border-orange-500/40 bg-orange-950/40 text-orange-400";
  }
  if (s.includes("assembl")) {
    return "border-amber-500/40 bg-amber-950/40 text-amber-400";
  }
  return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
}

export default function OrdersPage() {
  const { user, loading: authLoading, signInWithGoogle } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeInvoiceOrder, setActiveInvoiceOrder] = useState<Order | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveInvoiceOrder(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      Promise.resolve().then(() => setLoading(false));
      return;
    }

    async function fetchOrders() {
      const { data: ordersData } = await supabase
        .from("orders")
        .select("id, total, status, customer_name, customer_phone, customer_address, created_at")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });

      if (!ordersData || ordersData.length === 0) {
        setOrders([]);
        setLoading(false);
        return;
      }

      const orderIds = ordersData.map((o) => o.id);

      const { data: itemsData } = await supabase
        .from("order_items")
        .select("id, order_id, name, price, quantity")
        .in("order_id", orderIds);

      const combined: Order[] = ordersData.map((order) => ({
        ...order,
        items: (itemsData ?? []).filter((item) => item.order_id === order.id),
      }));

      setOrders(combined);
      setLoading(false);
    }

    fetchOrders();
  }, [user, authLoading]);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* Cyber Header */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-zinc-950 via-black to-black py-8">
        <div className="pointer-events-none absolute top-0 right-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.14)_0%,transparent_70%)]" />

        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-400">
            <Package className="h-4 w-4" />
            <span>Customer Hardware Portal</span>
          </div>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
            Order & <span className="text-red-500">Build Tracking</span>
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">
            Monitor real-time assembly progress, thermal stress-test telemetry, and delivery status.
          </p>
        </div>
      </section>

      {/* Main Orders List */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        {authLoading || loading ? (
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-12 text-center text-zinc-400">
            Loading your order history...
          </div>
        ) : !user ? (
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-12 text-center shadow-xl">
            <Package className="mx-auto h-12 w-12 text-zinc-600" />
            <h2 className="mt-4 text-xl font-bold text-white">Sign In to Track Orders</h2>
            <p className="mt-2 text-xs text-zinc-400 max-w-sm mx-auto">
              Please sign in with your account to view live build updates and past invoices.
            </p>
            <button
              type="button"
              onClick={signInWithGoogle}
              className="mt-6 rounded-xl bg-red-600 px-6 py-3 text-xs font-bold text-white transition hover:bg-red-700"
            >
              Sign In with Google
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="space-y-8">
            {/* Empty State Banner */}
            <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-12 text-center shadow-xl">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/60 text-zinc-500 mb-2">
                <Package className="h-7 w-7 text-red-500" />
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">No active orders found</h2>
              <p className="mt-2 text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                When you order a Ready-To-Ship system or configure a custom rig in our PC Builder,
                your live cleanroom assembly telemetry and tracking will stream here.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/ready-pcs"
                  className="rounded-xl bg-red-600 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 shadow-md shadow-red-950/40"
                >
                  Explore Ready PCs
                </Link>
                <Link
                  href="/pc-builder"
                  className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-6 py-2.5 text-xs font-bold text-zinc-300 transition hover:border-red-500 hover:text-white"
                >
                  Configure Custom Rig
                </Link>
              </div>
            </div>

            {/* Cleanroom Protocol Preview Showcase */}
            <div className="rounded-3xl border border-zinc-800/80 bg-zinc-950/70 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">
                    Zen PCs Assurance Protocol
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    Standard 5-Stage Build & Verification Pipeline
                  </h3>
                </div>
                <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-[10px] font-bold text-zinc-400">
                  Every Build Included
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
                {BUILD_STAGES.map((stage, idx) => {
                  const StageIcon = stage.icon;
                  return (
                    <div
                      key={stage.key}
                      className="flex flex-col items-center rounded-2xl border border-zinc-800/70 bg-zinc-900/50 p-4 text-center transition hover:border-zinc-700"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-red-400 mb-2">
                        <StageIcon className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Step 0{idx + 1}
                      </span>
                      <strong className="mt-1 text-xs font-bold text-white">{stage.label}</strong>
                      <span className="mt-0.5 text-[10px] text-zinc-400 leading-tight">
                        {stage.desc}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/60 pt-4 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Includes 48h FurMark + MemTest86 stress validation certificate
                </span>
                <span className="text-zinc-400">Direct courier tracking provided via SMS & Email</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Warranty & Orders Quick Stats Banner */}
            {(() => {
              const warrantyRecords = orders.map((o) => calculateWarrantyRecord(o));
              const activeWarrantiesCount = warrantyRecords.filter((w) => w.isActive).length;
              const pendingWarrantiesCount = warrantyRecords.filter((w) => w.isPending).length;
              const serviceDueCount = warrantyRecords.filter((w) => w.annualServiceDue).length;

              return (
                <div className="space-y-4">
                  {/* Global 1-Year Annual Service Alert Banner */}
                  {serviceDueCount > 0 && (
                    <div className="rounded-3xl border border-orange-500/50 bg-gradient-to-r from-orange-950/40 via-zinc-950 to-zinc-950 p-6 shadow-2xl">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-500/50 bg-orange-500/20 text-orange-400">
                            <AlertTriangle className="h-6 w-6 animate-pulse" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-bold text-white sm:text-lg">
                                Annual Maintenance Milestone Alert ({serviceDueCount} Build{serviceDueCount > 1 ? "s" : ""})
                              </h3>
                              <span className="rounded-full border border-orange-500/40 bg-orange-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-300">
                                1-Year Service Recommended
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-zinc-300 leading-relaxed max-w-2xl">
                              Your PC has reached its 1-year runtime milestone! High-performance gaming rigs require annual cooling loop inspection, Arctic MX-6 thermal compound repasting, and deep dust extraction to prevent thermal throttling and fan bearing wear.
                            </p>
                            <p className="mt-1 text-[11px] text-zinc-400">
                              • <strong>100% Free Labor:</strong> 3 Complimentary annual services are included with every Zen PCs build (logistics customer-borne). Unclaimed sessions expire after 3 years.
                            </p>
                          </div>
                        </div>

                        <Link
                          href="/support?category=warranty"
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-orange-950/50 transition hover:from-orange-500 hover:to-red-500"
                        >
                          <Wrench className="h-4 w-4" />
                          Book Free Service Now
                        </Link>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-3.5 sm:p-5 shadow-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Total Orders
                        </span>
                        <Package className="h-4 w-4 text-zinc-400" />
                      </div>
                      <div className="mt-2 text-2xl font-black text-white">{orders.length}</div>
                      <p className="mt-1 text-[11px] text-zinc-400">Custom rigs & verified components</p>
                    </div>

                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/15 p-5 shadow-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                          Active 3-Year Warranties
                        </span>
                        <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      </div>
                      <div className="mt-2 text-2xl font-black text-white">
                        {activeWarrantiesCount}{" "}
                        <span className="text-xs font-normal text-zinc-400">
                          ({pendingWarrantiesCount} pending dispatch)
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-emerald-300/80">Full hardware diagnostic & RMA coverage</p>
                    </div>

                    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-3.5 sm:p-5 shadow-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Free Annual Maintenance
                        </span>
                        <Wrench className="h-4 w-4 text-red-500" />
                      </div>
                      <div className="mt-2 text-2xl font-black text-white">
                        {warrantyRecords.reduce((acc, w) => acc + (w.isActive ? w.servicesTotal : 0), 0)}{" "}
                        <span className="text-xs font-normal text-zinc-400">Complimentary Sessions</span>
                      </div>
                      <p className="mt-1 text-[11px] text-zinc-400">
                        Deep-clean & thermal repaste (labor 100% free)
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {orders.map((order) => {
              const {
                fulfillmentType,
                stages,
                currentStageIndex,
                isCancelled,
                isFullyCompleted,
                statusLabel,
                pipelineTitle,
                pipelineNote,
              } = getOrderStageProgress(order.status, order.items, order.customer_address || "");
              const customMessage = extractCustomOrderMessage(order.customer_address || "");
              const warranty = calculateWarrantyRecord(order);

              return (
                <div
                  key={order.id}
                  className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 shadow-xl"
                >
                  {/* Order Top Bar */}
                  <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                          Order #{order.id}
                        </span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-xs text-zinc-400 font-medium">{statusLabel}</span>
                      </div>
                      <h3 className="mt-1 text-2xl font-black text-white">
                        {formatPrice(order.total)}
                      </h3>
                      <span className="text-xs text-zinc-500">Placed on {formatDate(order.created_at)}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveInvoiceOrder(order)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-bold text-zinc-200 transition hover:border-red-500/50 hover:bg-zinc-800 hover:text-white shadow-sm"
                        title="View & Download Tax Invoice"
                      >
                        <FileText className="h-3.5 w-3.5 text-red-500" />
                        <span>Tax Invoice</span>
                      </button>
                      <span
                        className={`rounded-full border px-3.5 py-1 text-xs font-bold ${getStatusBadgeStyle(
                          order.status
                        )}`}
                      >
                        {order.status || "Active Order"}
                      </span>
                    </div>
                  </div>

                  {/* Visual Dynamic Pipeline Stepper (5-Stage for Custom Builds, 3-Stage for Ready PCs & Components) */}
                  {isBankTransferOrder(order.status, order.customer_address || "") && (
                    <div className="pt-5">
                      <BankTransferCard
                        orderId={order.id}
                        amount={order.total}
                        status={order.status}
                        customerAddress={order.customer_address || ""}
                        onUpdated={(nextStatus, nextAddress) =>
                          setOrders((prev) =>
                            prev.map((o) =>
                              o.id === order.id
                                ? { ...o, status: nextStatus, customer_address: nextAddress }
                                : o
                            )
                          )
                        }
                      />
                    </div>
                  )}

                  <div className="py-8 border-b border-zinc-800/80">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-6">
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                          {pipelineTitle}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-zinc-500">
                          {pipelineNote}
                        </span>
                      </div>
                      {isCancelled ? (
                        <span className="text-xs font-semibold text-red-400">Order Halted • Cancelled</span>
                      ) : isFullyCompleted ? (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> All {stages.length} Stages Verified & Delivered
                        </span>
                      ) : (
                        <span className="text-xs text-zinc-400">
                          Current Stage: <strong className="text-white">{stages[currentStageIndex]?.label}</strong>
                        </span>
                      )}
                    </div>

                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        fulfillmentType === "custom_build" ? "sm:grid-cols-5" : "sm:grid-cols-3"
                      }`}
                    >
                      {stages.map((stage, idx) => {
                        const StageIcon = getStageIcon(stage.key);

                        let isComplete = false;
                        let isCurrent = false;

                        if (isCancelled) {
                          isComplete = false;
                          isCurrent = false;
                        } else if (isFullyCompleted) {
                          isComplete = true;
                          isCurrent = false;
                        } else {
                          isComplete = idx < currentStageIndex;
                          isCurrent = idx === currentStageIndex;
                        }

                        const isFinalCompleted = isFullyCompleted && idx === stages.length - 1;

                        return (
                          <div
                            key={stage.key}
                            className={`relative flex flex-col items-center rounded-2xl border p-3.5 text-center transition ${
                              isCancelled
                                ? "border-zinc-900 bg-zinc-950/40 opacity-40 text-zinc-600"
                                : isFinalCompleted
                                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300 shadow-md shadow-emerald-950/30"
                                : isCurrent
                                ? "border-amber-500 bg-amber-500/15 text-amber-400 shadow-md shadow-amber-950/40"
                                : isComplete
                                ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-400"
                                : "border-zinc-800/80 bg-zinc-900/40 opacity-40 text-zinc-600"
                            }`}
                          >
                            <div className="relative mb-1">
                              <StageIcon
                                className={`h-5 w-5 ${
                                  isCancelled
                                    ? "text-zinc-600"
                                    : isFinalCompleted
                                    ? "text-emerald-400"
                                    : isCurrent
                                    ? "text-amber-400 animate-pulse"
                                    : isComplete
                                    ? "text-emerald-400"
                                    : "text-zinc-600"
                                }`}
                              />
                              {isComplete && (
                                <span className="absolute -bottom-1 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[8px] font-bold text-black shadow-sm">
                                  ✓
                                </span>
                              )}
                            </div>
                            <span className="mt-1 text-xs font-bold text-white">{stage.label}</span>
                            <span
                              className={`text-[10px] ${
                                isFinalCompleted
                                  ? "text-emerald-400 font-semibold"
                                  : isCurrent
                                  ? "text-amber-300 font-medium"
                                  : isComplete
                                  ? "text-emerald-400/80"
                                  : "text-zinc-500"
                              }`}
                            >
                              {isFinalCompleted ? "Delivered & Verified" : stage.desc}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {customMessage && (
                      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 text-xs">
                        <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-400">
                            Custom Order Message / Lab Update
                          </span>
                          <p className="mt-0.5 text-zinc-200 leading-relaxed">{customMessage}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Warranty & Protection Card */}
                  {warranty.isComponentOnly ? (
                    <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300">
                            <ShieldCheck className="h-5 w-5 text-sky-400" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm font-bold text-white sm:text-base">
                                Manufacturer / Brand Direct Warranty (OEM)
                              </h4>
                              <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                                {warranty.statusLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-zinc-400">
                              Standalone components carry official manufacturer warranty (handled directly by the brand). No Zen PCs assembly or annual PC maintenance applies.
                            </p>
                          </div>
                        </div>
                        <Link
                          href="/warranty-rma"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 transition hover:text-white hover:underline"
                        >
                          <span>Warranty & RMA Policy</span>
                          <ExternalLink className="h-3 w-3 text-red-400" />
                        </Link>
                      </div>
                    </div>
                  ) : (
                  <div
                    className={`mt-6 rounded-2xl border p-5 sm:p-6 transition ${
                      warranty.isActive
                        ? "border-emerald-500/40 bg-gradient-to-br from-emerald-950/25 via-zinc-950 to-zinc-950 shadow-lg shadow-emerald-950/20"
                        : warranty.isPending
                        ? "border-amber-500/30 bg-gradient-to-br from-amber-950/15 via-zinc-950 to-zinc-950"
                        : "border-zinc-800/60 bg-zinc-950/60 opacity-60"
                    }`}
                  >
                    {/* Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            warranty.isActive
                              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                              : warranty.isPending
                              ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                              : "border-zinc-800 bg-zinc-900 text-zinc-500"
                          }`}
                        >
                          {warranty.isCancelled ? (
                            <ShieldAlert className="h-5 w-5 text-red-400" />
                          ) : (
                            <ShieldCheck className="h-5 w-5" />
                          )}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-bold text-white sm:text-base">
                              {warranty.isBYOP
                                ? "Includes 1-Year Comprehensive Assembly Warranty"
                                : "Zen PCs 3-Year Hardware Warranty & Protection"}
                            </h4>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                warranty.isActive
                                  ? "border border-emerald-500/40 bg-emerald-500/20 text-emerald-300"
                                  : warranty.isPending
                                  ? "border border-amber-500/40 bg-amber-500/20 text-amber-300"
                                  : "border border-red-500/30 bg-red-950/30 text-red-400"
                              }`}
                            >
                              {warranty.isActive ? (
                                <>
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                  {warranty.isBYOP ? "1-Year Assembly Warranty Active" : "3-Year Warranty Active"}
                                </>
                              ) : warranty.isPending ? (
                                <>
                                  <Clock className="h-3 w-3" />
                                  Activates Upon Delivery / Dispatch
                                </>
                              ) : (
                                "Warranty Void (Cancelled)"
                              )}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {warranty.isActive
                              ? warranty.isBYOP
                                ? "Your BYOP build has been delivered. Your 1-Year Comprehensive Assembly Warranty is active, including 1 free service."
                                : "Your build has been shipped/delivered. Your comprehensive 3-year hardware warranty is active."
                              : warranty.isPending
                              ? warranty.isBYOP
                                ? "Confirmed BYOP build in progress. 1-Year Assembly Warranty starts upon delivery."
                                : "Confirmed build in progress. Coverage officially starts on the day your system is dispatched/delivered."
                              : "This order was cancelled prior to shipping. Warranty coverage is inactive."}
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/warranty-rma"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 transition hover:text-white hover:underline"
                      >
                        <span>Warranty & RMA Policy</span>
                        <ExternalLink className="h-3 w-3 text-red-400" />
                      </Link>
                    </div>

                    {/* Specific Milestone Alert inside this order card */}
                    {warranty.annualServiceDue && (
                      <div className="mt-4 rounded-xl border border-orange-500/50 bg-gradient-to-r from-orange-950/40 via-zinc-950 to-zinc-950 p-4 shadow-md">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-2.5">
                            <AlertTriangle className="h-5 w-5 text-orange-400 shrink-0 mt-0.5 animate-pulse" />
                            <div>
                              <div className="flex items-center gap-2">
                                <strong className="text-xs font-bold text-orange-300">
                                  {warranty.isBYOP
                                    ? "⚠️ Complimentary Assembly Service Due!"
                                    : `⚠️ Year ${warranty.serviceMilestoneYear} Milestone: Complimentary Annual Service Due!`}
                                </strong>
                                <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-[10px] font-bold text-orange-300">
                                  Service #{warranty.servicesClaimed + 1} of {warranty.servicesTotal}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] text-zinc-300 leading-relaxed">
                                {warranty.isBYOP
                                  ? `This BYOP build has been operational for ${warranty.yearsElapsed} years. Claim your 1 complimentary comprehensive clean and thermal tune-up session to ensure hardware longevity.`
                                  : `This system has been operational for ${warranty.yearsElapsed} years. Redeem your complimentary annual deep-clean and Arctic MX-6 thermal repaste session to protect silicon integrity and boost headroom.`}
                              </p>
                            </div>
                          </div>

                          <Link
                            href="/support?category=warranty"
                            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-orange-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-orange-500 shadow-md shadow-orange-950/40"
                          >
                            <Wrench className="h-3.5 w-3.5" />
                            {warranty.isBYOP
                              ? "Claim 1 Free Service"
                              : `Claim Free Service #${warranty.servicesClaimed + 1}`}
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Expired notice */}
                    {warranty.isExpired && (
                      <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-xs text-zinc-400">
                        <div className="flex items-center gap-2 font-bold text-zinc-300">
                          <ShieldAlert className="h-4 w-4 text-zinc-500" />
                          {warranty.isBYOP
                            ? `1-Year Assembly Coverage Term Concluded (${warranty.endDateFormatted})`
                            : `3-Year Coverage Term Concluded (${warranty.endDateFormatted})`}
                        </div>
                        <p className="mt-1 text-[11px] text-zinc-500">
                          {warranty.isBYOP
                            ? "This BYOP system has completed its full 12-month assembly warranty term. Any unclaimed complimentary service expires upon conclusion of the 1-year warranty term."
                            : "This system has completed its full 36-month comprehensive coverage. Under Zen PCs terms, all complimentary annual service sessions expire when the 3-year term concludes."}
                        </p>
                      </div>
                    )}

                    {/* Dates & Coverage Details Grid */}
                    {warranty.isActive ? (
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {/* Warranty Start Date */}
                        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            Warranty Started
                          </span>
                          <div className="mt-1 flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-emerald-400" />
                            <strong className="text-base font-bold text-white">
                              {warranty.startDateFormatted}
                            </strong>
                          </div>
                          <span className="mt-1 block text-[11px] text-zinc-400">
                            Activated on dispatch & handover
                          </span>
                        </div>

                        {/* Warranty End Date (Expires) */}
                        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-4">
                          <div className="flex items-center justify-between">
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                              Warranty Valid Until (Ends)
                            </span>
                            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                              {warranty.daysRemaining} days left
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-emerald-400" />
                            <strong className="text-base font-extrabold text-white">
                              {warranty.endDateFormatted}
                            </strong>
                          </div>
                          {/* Elapsed Timeline progress bar */}
                          <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full transition-all"
                              style={{ width: `${warranty.percentElapsed}%` }}
                            />
                          </div>
                          <span className="mt-1 block text-[10px] text-emerald-300/80 font-medium">
                            {warranty.percentElapsed}% of {warranty.warrantyYears}-Year Term Elapsed
                          </span>
                        </div>

                        {/* Complimentary Services */}
                        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
                          <div className="flex items-center justify-between">
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                              {warranty.isBYOP ? "Free Assembly Service" : "Free Annual Services"}
                            </span>
                            <span className="text-[10px] font-bold text-red-400">
                              {warranty.servicesClaimed}/{warranty.servicesTotal} Claimed
                            </span>
                          </div>

                          <div className="mt-1 flex items-center gap-2">
                            <Wrench className="h-4 w-4 text-red-400" />
                            <strong className="text-base font-bold text-white">
                              {warranty.servicesRemaining} Service{warranty.servicesRemaining === 1 ? "" : "s"} Left
                            </strong>
                          </div>

                          {/* Visual Session Pills */}
                          <div className="mt-2 flex gap-1.5">
                            {Array.from({ length: warranty.servicesTotal }, (_, i) => i + 1).map((num) => {
                              const isClaimed = num <= warranty.servicesClaimed;
                              return (
                                <span
                                  key={num}
                                  className={`flex-1 rounded py-0.5 text-center text-[9px] font-bold ${
                                    isClaimed
                                      ? "bg-zinc-800 text-zinc-500 line-through"
                                      : "bg-red-500/20 text-red-300 border border-red-500/30"
                                  }`}
                                >
                                  {warranty.isBYOP ? "Session #1" : `Yr ${num}`}: {isClaimed ? "Done" : "Free"}
                                </span>
                              );
                            })}
                          </div>
                          <span className="mt-1 block text-[10px] text-zinc-500">
                            {warranty.isBYOP
                              ? "Includes 1 free service (Shipping on customer)"
                              : "Unclaimed sessions expire after 3 years"}
                          </span>
                        </div>
                      </div>
                    ) : warranty.isPending ? (
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            Warranty Period
                          </span>
                          <div className="mt-1 flex items-center gap-2">
                            <Clock className="h-4 w-4 text-amber-400" />
                            <strong className="text-base font-bold text-white">
                              {warranty.isBYOP ? "1 Year (12 Months)" : "3 Years (36 Months)"}
                            </strong>
                          </div>
                          <span className="mt-1 block text-[11px] text-amber-400 font-medium">
                            Starts immediately upon doorstep delivery
                          </span>
                        </div>

                        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            Warranty Expiration Date
                          </span>
                          <div className="mt-1 flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-zinc-500" />
                            <strong className="text-base font-bold text-zinc-300">
                              {warranty.isBYOP ? "+1 Year From Delivery" : "+3 Years From Delivery"}
                            </strong>
                          </div>
                          <span className="mt-1 block text-[11px] text-zinc-400">
                            Exact expiration timestamp recorded on delivery
                          </span>
                        </div>

                        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            Complimentary Services
                          </span>
                          <div className="mt-1 flex items-center gap-2">
                            <Wrench className="h-4 w-4 text-red-400" />
                            <strong className="text-base font-bold text-white">
                              {warranty.isBYOP ? "1 Free Service" : "3 Free Annual Services"}
                            </strong>
                          </div>
                          <span className="mt-1 block text-[11px] text-zinc-400">
                            {warranty.isBYOP
                              ? "Includes 1 service free (Shipping on customer)"
                              : "Allocated to this build upon handover"}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 rounded-xl border border-red-900/40 bg-red-950/20 p-4 text-xs text-red-400">
                        This order was cancelled prior to shipping. No active warranty or maintenance services are associated with this order.
                      </div>
                    )}

                    {/* Policy Terms Strip */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/60 pt-3 text-xs text-zinc-400">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                        <span>🛡️ {warranty.isBYOP ? "Includes 1-Year Comprehensive Assembly Warranty" : "3-Year Hardware Warranty"}</span>
                        <span>🔧 {warranty.isBYOP ? "1 Service Free" : "3 Free Annual Services"} (Shipping on customer)</span>
                        <span>🚫 Strict No-Return Policy</span>
                        <span className="text-zinc-500">
                          • <strong>No-Return Policy:</strong> All custom builds and opened components are final sale.
                        </span>
                        <span className="text-zinc-500">
                          • <strong>Free Labor:</strong> 100% free diagnostic and replacement labor during warranty.
                        </span>
                        <span className="text-zinc-500">
                          • <strong>Logistics:</strong> Customer covers two-way insured courier shipping for services.
                        </span>
                      </div>

                      {warranty.isActive ? (
                        <Link
                          href="/warranty-rma"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 hover:underline"
                        >
                          <span>Claim Service or Request RMA</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      ) : (
                        <Link
                          href="/warranty-rma"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white hover:underline"
                        >
                          <span>View Full RMA Terms</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                  )}

                {/* Items in this Order */}
                <div className="pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4">
                    Components & Systems in Build
                  </h4>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl border border-zinc-800/60 bg-zinc-900/50 p-4 text-xs"
                      >
                        <div>
                          <strong className="text-white block text-sm">{item.name}</strong>
                          <span className="text-zinc-500">Qty: {item.quantity}</span>
                        </div>
                        <span className="font-extrabold text-red-400">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer note */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/60 pt-4 text-xs text-zinc-500">
                  <div className="flex flex-wrap items-center gap-3">
                    <span>Assigned Assembly Engineer: Senior Hardware Specialist (Lab Bay 04)</span>
                    <span className="text-zinc-700 hidden sm:inline">•</span>
                    <button
                      type="button"
                      onClick={() => setActiveInvoiceOrder(order)}
                      className="inline-flex items-center gap-1.5 font-semibold text-zinc-300 hover:text-white underline decoration-zinc-700 underline-offset-4"
                    >
                      <FileText className="h-3.5 w-3.5 text-red-500" />
                      <span>Download Tax Invoice (PDF)</span>
                    </button>
                  </div>
                  <Link href="/support" className="text-red-400 hover:underline">
                    Need Help with this Order? Contact Support →
                  </Link>
                </div>
              </div>
            );
          })}
          </div>
        )}
      </section>

      {/* Invoice Modal Overlay */}
      {activeInvoiceOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto"
          onClick={() => setActiveInvoiceOrder(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <InvoiceView
              order={activeInvoiceOrder}
              items={activeInvoiceOrder.items || []}
              isModal={true}
              onClose={() => setActiveInvoiceOrder(null)}
            />
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
