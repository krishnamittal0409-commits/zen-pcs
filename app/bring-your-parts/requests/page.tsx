"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import {
  BYOP_ASSEMBLY_FEE,
  BYOP_STAGES,
  ByopPart,
  ByopSubmission,
  addByopSubmissionToCart,
  classifyByopStatus,
  getByopStageIndex,
  getByopStatusBadgeClass,
} from "@/lib/byop";
import {
  Wrench,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  MessageSquare,
  CreditCard,
  ArrowRight,
  ArrowLeft,
  Plus,
  Search,
  Lock,
} from "lucide-react";

const supabase = createClient();

type FilterTab = "all" | "pending" | "eligible" | "active" | "rejected";

export default function MyByopRequestsPage() {
  const { user, loading: authLoading, signInWithGoogle } = useAuth();
  const { showToast } = useFeedback();
  const router = useRouter();

  const [submissions, setSubmissions] = useState<ByopSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [payingSubId, setPayingSubId] = useState<number | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      Promise.resolve().then(() => setLoading(false));
      return;
    }

    async function loadSubmissions() {
      setLoading(true);
      const { data: subs, error } = await supabase
        .from("custom_build_submissions")
        .select("id, status, wants_os, os_choice, total_fee, created_at")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });

      if (error || !subs || subs.length === 0) {
        setSubmissions([]);
        setLoading(false);
        return;
      }

      const subIds = subs.map((s) => s.id);
      const { data: partsData } = await supabase
        .from("custom_build_parts")
        .select("id, submission_id, category, raw_text")
        .in("submission_id", subIds);

      const allParts = (partsData ?? []) as ByopPart[];
      const formatted: ByopSubmission[] = subs.map((s) => {
        const subParts = allParts.filter((p) => p.submission_id === s.id);
        const noteRow = subParts.find((p) => p.category === "__admin_note__");
        return {
          ...s,
          parts: subParts.filter((p) => p.category !== "__admin_note__"),
          adminNote: noteRow?.raw_text || "",
        };
      });

      setSubmissions(formatted);
      setLoading(false);
    }

    loadSubmissions();
  }, [user, authLoading]);

  const counts = useMemo(() => {
    const result = { all: submissions.length, pending: 0, eligible: 0, active: 0, rejected: 0 };
    for (const sub of submissions) {
      const { isRejected, isWaitingForParts, isPaidOrActive, isPending } = classifyByopStatus(sub.status);
      if (isRejected) result.rejected++;
      else if (isWaitingForParts) result.eligible++;
      else if (isPaidOrActive) result.active++;
      else if (isPending) result.pending++;
    }
    return result;
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((sub) => {
      const { isRejected, isWaitingForParts, isPaidOrActive, isPending } = classifyByopStatus(sub.status);
      if (filterTab === "pending" && !isPending) return false;
      if (filterTab === "eligible" && !isWaitingForParts) return false;
      if (filterTab === "active" && !isPaidOrActive) return false;
      if (filterTab === "rejected" && !isRejected) return false;

      if (!q) return true;
      const matchesId = `#${sub.id}`.includes(q) || String(sub.id).includes(q);
      const matchesPart = sub.parts.some(
        (p) => p.raw_text.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
      const matchesStatus = sub.status.toLowerCase().includes(q);
      return matchesId || matchesPart || matchesStatus;
    });
  }, [submissions, filterTab, searchQuery]);

  async function handleProceedToCheckout(sub: ByopSubmission) {
    if (!user) return;
    setPayingSubId(sub.id);
    const { ok, error } = await addByopSubmissionToCart(supabase, user.id, sub);
    setPayingSubId(null);

    if (!ok) {
      showToast("Could not add BYOP service to checkout: " + (error || "Unknown error"), "error");
      return;
    }

    router.push("/checkout");
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/bring-your-parts"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to BYOP Builder
            </Link>
            <div className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500">
              <Wrench className="h-3.5 w-3.5" />
              <span>Bring Your Own Parts</span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-black text-white">
              My BYOP Build Requests
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Track compatibility review, hub drop-off eligibility, bench testing, and payment status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/account"
              className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              My Profile
            </Link>
            <Link
              href="/bring-your-parts"
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-500"
            >
              <Plus className="h-3.5 w-3.5" />
              New BYOP Request
            </Link>
          </div>
        </div>

        {!authLoading && !user ? (
          <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-950 p-10 text-center max-w-lg mx-auto">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-white">Sign in to view your BYOP requests</h2>
            <p className="mt-2 text-xs text-zinc-400">
              Sign in with your Google account to track your submitted custom hardware builds and proceed to checkout once approved.
            </p>
            <button
              type="button"
              onClick={signInWithGoogle}
              className="mt-6 rounded-xl bg-red-600 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-red-500"
            >
              Sign in with Google
            </button>
          </div>
        ) : (
          <>
            {/* Filter Tabs + Search */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: "all", label: "All", count: counts.all },
                    { key: "pending", label: "Pending Review", count: counts.pending },
                    { key: "eligible", label: "Eligible & Ready", count: counts.eligible },
                    { key: "active", label: "Paid / Assembly", count: counts.active },
                    { key: "rejected", label: "Rejected", count: counts.rejected },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilterTab(tab.key)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      filterTab === tab.key
                        ? "border-red-500 bg-red-600/20 text-white"
                        : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search #ID or part..."
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                />
              </div>
            </div>

            {/* Submissions List */}
            <div className="mt-6 space-y-5">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-48 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50"
                  />
                ))
              ) : filteredSubmissions.length === 0 ? (
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-10 text-center">
                  <p className="text-sm font-semibold text-white">
                    {submissions.length === 0
                      ? "You haven't submitted any Bring Your Own Parts requests yet."
                      : "No BYOP requests match this filter."}
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Submit your parts list for compatibility review before shipping or dropping them off.
                  </p>
                  <Link
                    href="/bring-your-parts"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-500"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Submit BYOP Build
                  </Link>
                </div>
              ) : (
                filteredSubmissions.map((sub) => {
                  const { isRejected, isWaitingForParts, isPaidOrActive, isPending } =
                    classifyByopStatus(sub.status);
                  const stageIdx = getByopStageIndex(sub.status);

                  return (
                    <div
                      key={sub.id}
                      className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 space-y-4 shadow-lg"
                    >
                      {/* Top Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-3.5">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="text-sm font-black text-white">
                              BYOP Request #{sub.id}
                            </span>
                            <span className="text-xs text-zinc-500">
                              {new Date(sub.created_at).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            Assembly Fee:{" "}
                            <strong className="text-white">
                              ₹{(sub.total_fee ?? BYOP_ASSEMBLY_FEE).toLocaleString("en-IN")}
                            </strong>
                            {sub.wants_os && sub.os_choice && (
                              <span className="ml-2 text-zinc-400">• OS: {sub.os_choice}</span>
                            )}
                          </p>
                        </div>

                        <span
                          className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${getByopStatusBadgeClass(
                            sub.status
                          )}`}
                        >
                          {sub.status}
                        </span>
                      </div>

                      {/* 4-Step Progress Tracker */}
                      {!isRejected && (
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {BYOP_STAGES.map((label, idx) => {
                            const done = stageIdx >= idx;
                            const active = stageIdx === idx;
                            return (
                              <div
                                key={label}
                                className={`rounded-xl border px-3 py-2 text-[11px] transition ${
                                  active
                                    ? "border-red-500/60 bg-red-950/20 text-white font-bold"
                                    : done
                                    ? "border-emerald-500/30 bg-emerald-950/15 text-emerald-300 font-semibold"
                                    : "border-zinc-800/80 bg-zinc-900/40 text-zinc-500"
                                }`}
                              >
                                <span className="block text-[9px] uppercase tracking-wider opacity-75">
                                  Step {idx + 1}
                                </span>
                                <span className="mt-0.5 block leading-tight">{label}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Status Action Banner */}
                      {isPending && (
                        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 text-xs text-amber-200">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                          <span>
                            <strong>Under Compatibility Review:</strong> Please wait for our engineering team to confirm eligibility before shipping or dropping off your parts.
                          </span>
                        </div>
                      )}

                      {isWaitingForParts && (
                        <div className="flex flex-col gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-4 text-xs text-emerald-200 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-2.5">
                            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <div>
                              <strong className="block text-emerald-300">
                                Build Eligible &amp; Confirmed — Ready for Payment &amp; Parts
                              </strong>
                              <span className="mt-0.5 block text-[11px] text-zinc-300">
                                Complete checkout &amp; enter your return delivery address, then ship or drop off your parts at our authorized Zen PCs center (Quote #{sub.id}).
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={payingSubId === sub.id}
                            onClick={() => handleProceedToCheckout(sub)}
                            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500 disabled:opacity-50"
                          >
                            <CreditCard className="h-3.5 w-3.5" />
                            <span>
                              {payingSubId === sub.id ? "Preparing..." : "Proceed to Checkout & Pay"}
                            </span>
                          </button>
                        </div>
                      )}

                      {isPaidOrActive && (
                        <div className="flex flex-col gap-2.5 rounded-xl border border-sky-500/30 bg-sky-950/20 p-3.5 text-xs text-sky-200 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                            <span>
                              <strong>Active in Orders Pipeline:</strong> Your BYOP build is confirmed and tracked alongside your shipping details in Orders.
                            </span>
                          </div>
                          <Link
                            href="/orders"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-900/30 px-3.5 py-2 text-xs font-bold text-sky-200 hover:bg-sky-900/50"
                          >
                            View in Orders <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}

                      {isRejected && (
                        <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-950/20 p-3.5 text-xs text-red-200">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                          <span>
                            <strong>Build Not Eligible:</strong> This parts combination could not be approved for assembly. See our team&apos;s note below or submit an updated build.
                          </span>
                        </div>
                      )}

                      {/* Admin Note */}
                      {sub.adminNote && (
                        <div className="rounded-xl border border-zinc-800 bg-black/60 p-3.5 text-xs">
                          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
                            <MessageSquare className="h-3.5 w-3.5" />
                            Zen PCs Lab Engineer Note
                          </span>
                          <p className="mt-1.5 text-zinc-200">{sub.adminNote}</p>
                        </div>
                      )}

                      {/* Parts Grid */}
                      <div>
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                          Submitted Parts ({sub.parts.length})
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                          {sub.parts.map((part) => (
                            <div
                              key={part.id}
                              className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3 py-2 text-xs"
                            >
                              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">
                                {part.category}
                              </span>
                              <span className="text-zinc-200">{part.raw_text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
