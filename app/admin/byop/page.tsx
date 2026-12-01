"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import {
  BYOP_ASSEMBLY_FEE,
  ByopPart,
  classifyByopStatus,
  getByopStatusBadgeClass,
} from "@/lib/byop";
import {
  Wrench,
  ArrowLeft,
  Search,
  MessageSquare,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Lock,
} from "lucide-react";

const supabase = createClient();

interface AdminByopSubmission {
  id: number;
  user_id: string | null;
  status: string;
  wants_os: boolean;
  os_choice: string | null;
  os_fee: number | null;
  assembly_fee: number | null;
  total_fee: number | null;
  created_at: string;
  parts: ByopPart[];
}

const ADMIN_BYOP_STATUSES = [
  "pending review",
  "approved - waiting for parts",
  "parts received",
  "assembling",
  "stress testing",
  "paid & confirmed",
  "shipped",
  "completed",
  "rejected",
];

type AdminFilterTab = "all" | "pending" | "waiting" | "active" | "rejected";

function formatPrice(value: number | null | undefined): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value ?? 0);
}

export default function AdminByopConsolePage() {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const { showToast } = useFeedback();

  const [submissions, setSubmissions] = useState<AdminByopSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterTab, setFilterTab] = useState<AdminFilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [noteInputs, setNoteInputs] = useState<Record<number, string>>({});
  const [savingMsgId, setSavingMsgId] = useState<number | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<number | null>(null);

  async function fetchSubmissions() {
    setLoading(true);
    const { data: subs, error } = await supabase
      .from("custom_build_submissions")
      .select("*")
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
    const combined: AdminByopSubmission[] = subs.map((s) => ({
      ...s,
      parts: allParts.filter((p) => p.submission_id === s.id),
    }));

    setSubmissions(combined);
    setLoading(false);
  }

  useEffect(() => {
    if (authLoading || !user || !isAdmin) return;
    let cancelled = false;

    async function loadInitial() {
      const { data: subs, error } = await supabase
        .from("custom_build_submissions")
        .select("*")
        .order("created_at", { ascending: false });

      if (cancelled) return;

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

      if (cancelled) return;

      const allParts = (partsData ?? []) as ByopPart[];
      const combined: AdminByopSubmission[] = subs.map((s) => ({
        ...s,
        parts: allParts.filter((p) => p.submission_id === s.id),
      }));

      setSubmissions(combined);
      setLoading(false);
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, [authLoading, user, isAdmin]);

  async function updateSubmissionStatus(submissionId: number, newStatus: string) {
    setUpdatingStatusId(submissionId);
    const { error } = await supabase
      .from("custom_build_submissions")
      .update({ status: newStatus })
      .eq("id", submissionId);

    if (error) {
      setUpdatingStatusId(null);
      showToast("Could not update status: " + error.message, "error");
      return;
    }

    setSubmissions((prev) =>
      prev.map((s) => (s.id === submissionId ? { ...s, status: newStatus } : s))
    );

    // Keep linked Order status in sync if customer already checked out this BYOP submission
    const statusMap: Record<string, string> = {
      assembling: "Assembly (Cleanroom Wiring)",
      "stress testing": "Stress Test (48h Thermal Run)",
      shipped: "Shipped",
      completed: "Completed",
      rejected: "Cancelled",
    };
    const mappedOrderStatus = statusMap[newStatus];
    if (mappedOrderStatus) {
      const { data: matchedItems } = await supabase
        .from("order_items")
        .select("order_id")
        .ilike("name", `BYOP Assembly Service (#${submissionId}%`);

      const orderIds = (matchedItems ?? []).map((i) => i.order_id);
      if (orderIds.length > 0) {
        await supabase.from("orders").update({ status: mappedOrderStatus }).in("id", orderIds);
      }
    }

    setUpdatingStatusId(null);
    showToast(`Submission #${submissionId} updated to "${newStatus}".`, "success");
  }

  async function saveByopMessage(submissionId: number, messageText: string) {
    setSavingMsgId(submissionId);
    const trimmed = messageText.trim();

    await supabase
      .from("custom_build_parts")
      .delete()
      .eq("submission_id", submissionId)
      .eq("category", "__admin_note__");

    if (trimmed) {
      const { error } = await supabase.from("custom_build_parts").insert({
        submission_id: submissionId,
        category: "__admin_note__",
        raw_text: trimmed,
      });
      if (error) {
        setSavingMsgId(null);
        showToast("Could not save note: " + error.message, "error");
        return;
      }
    }

    await fetchSubmissions();
    setSavingMsgId(null);
    showToast(`Customer note saved for BYOP #${submissionId}.`, "success");
  }

  const counts = useMemo(() => {
    const c = { all: submissions.length, pending: 0, waiting: 0, active: 0, rejected: 0 };
    for (const s of submissions) {
      const { isRejected, isWaitingForParts, isPaidOrActive, isPending } = classifyByopStatus(s.status);
      if (isRejected) c.rejected++;
      else if (isWaitingForParts) c.waiting++;
      else if (isPaidOrActive) c.active++;
      else if (isPending) c.pending++;
    }
    return c;
  }, [submissions]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((s) => {
      const { isRejected, isWaitingForParts, isPaidOrActive, isPending } = classifyByopStatus(s.status);
      if (filterTab === "pending" && !isPending) return false;
      if (filterTab === "waiting" && !isWaitingForParts) return false;
      if (filterTab === "active" && !isPaidOrActive) return false;
      if (filterTab === "rejected" && !isRejected) return false;

      if (!q) return true;
      const matchesId = `#${s.id}`.includes(q) || String(s.id).includes(q);
      const matchesPart = s.parts.some(
        (p) => p.raw_text.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
      const matchesStatus = s.status.toLowerCase().includes(q);
      return matchesId || matchesPart || matchesStatus;
    });
  }, [submissions, filterTab, searchQuery]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="mx-auto max-w-6xl px-6 py-20 text-center text-sm text-zinc-400">
          Verifying admin session...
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
          <h1 className="text-xl font-bold text-white">Admin Access Required</h1>
          <p className="mt-2 text-xs text-zinc-400">
            You must be signed in as a Zen PCs administrator to access the BYOP Operations Console.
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

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Admin Command Center
            </Link>
            <div className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500">
              <Wrench className="h-3.5 w-3.5" />
              <span>Admin BYOP Operations</span>
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-black text-white">
              Bring Your Own Parts Console
            </h1>
            <p className="mt-1 text-xs text-zinc-400">
              Review compatibility, approve eligibility, send lab instructions, and sync build status with Orders.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchSubmissions}
            disabled={loading}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-bold text-white transition hover:border-zinc-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh Queue
          </button>
        </div>

        {/* Filter Tabs + Search */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", label: "All Queue", count: counts.all },
                { key: "pending", label: "Pending Review", count: counts.pending },
                { key: "waiting", label: "Waiting for Parts", count: counts.waiting },
                { key: "active", label: "Assembly / Paid", count: counts.active },
                { key: "rejected", label: "Rejected", count: counts.rejected },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterTab(tab.key)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
                  filterTab === tab.key
                    ? "border-red-500 bg-red-600/20 text-white"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search #ID, part, or status..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* Queue List */}
        <div className="mt-6 space-y-5">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50"
              />
            ))
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-10 text-center text-sm text-zinc-400">
              No BYOP submissions match this filter.
            </div>
          ) : (
            filtered.map((submission) => {
              const realParts = submission.parts.filter((p) => p.category !== "__admin_note__");
              const existingNote =
                submission.parts.find((p) => p.category === "__admin_note__")?.raw_text || "";
              const draftNote =
                noteInputs[submission.id] !== undefined ? noteInputs[submission.id] : existingNote;

              return (
                <div
                  key={submission.id}
                  className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/50 px-6 py-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-black text-white">
                          Submission #{submission.id}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getByopStatusBadgeClass(
                            submission.status
                          )}`}
                        >
                          {submission.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {new Date(submission.created_at).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={updatingStatusId === submission.id}
                        onClick={() =>
                          updateSubmissionStatus(submission.id, "approved - waiting for parts")
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-600/40 bg-emerald-950/40 px-3 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-900/50 disabled:opacity-50"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Confirm Eligible
                      </button>
                      <button
                        type="button"
                        disabled={updatingStatusId === submission.id}
                        onClick={() => updateSubmissionStatus(submission.id, "rejected")}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-600/40 bg-red-950/40 px-3 py-1.5 text-[11px] font-bold text-red-300 hover:bg-red-900/50 disabled:opacity-50"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Reject
                      </button>

                      <select
                        value={submission.status}
                        disabled={updatingStatusId === submission.id}
                        onChange={(e) => updateSubmissionStatus(submission.id, e.target.value)}
                        className="rounded-xl border border-zinc-700 bg-black px-3 py-1.5 text-xs font-semibold text-white capitalize outline-none focus:border-red-500"
                      >
                        {!ADMIN_BYOP_STATUSES.includes(submission.status) && (
                          <option value={submission.status} disabled>
                            {submission.status}
                          </option>
                        )}
                        {ADMIN_BYOP_STATUSES.map((s) => (
                          <option key={s} value={s} className="capitalize">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    {/* Parts Grid */}
                    <div>
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                        Parts Listed ({realParts.length})
                      </p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {realParts.map((part) => (
                          <div
                            key={part.id}
                            className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3 py-2 text-xs"
                          >
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                              {part.category}
                            </span>
                            <span className="text-zinc-200">{part.raw_text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Customer Note Editor */}
                    <div className="rounded-xl border border-zinc-800 bg-black/50 p-3.5">
                      <span className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        <MessageSquare className="h-3.5 w-3.5" />
                        Message to Customer (Eligibility / Drop-off Hub / Rejection Reason)
                      </span>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={draftNote}
                          onChange={(e) =>
                            setNoteInputs((prev) => ({
                              ...prev,
                              [submission.id]: e.target.value,
                            }))
                          }
                          placeholder="e.g. Build eligible! Ship or drop off parts at Zen PCs Lab Sector 62 Noida"
                          className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                        />
                        <button
                          type="button"
                          disabled={savingMsgId === submission.id}
                          onClick={() => saveByopMessage(submission.id, draftNote)}
                          className="shrink-0 rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-500 disabled:opacity-50"
                        >
                          {savingMsgId === submission.id ? "Saving..." : "Save & Send Note"}
                        </button>
                      </div>
                    </div>

                    {/* Fee Summary */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-3 text-xs text-zinc-400">
                      <div className="flex flex-wrap items-center gap-4">
                        <span>
                          OS:{" "}
                          <strong className="text-zinc-200">
                            {submission.wants_os ? submission.os_choice : "Not requested"}
                          </strong>
                        </span>
                        <span>
                          Assembly:{" "}
                          <strong className="text-zinc-200">
                            {formatPrice(submission.assembly_fee ?? BYOP_ASSEMBLY_FEE)}
                          </strong>
                        </span>
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          1-Year Assembly Warranty • 1 Free Service
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-zinc-400 mr-2">Total Labor Fee:</span>
                        <span className="text-sm font-black text-red-500">
                          {formatPrice(submission.total_fee ?? BYOP_ASSEMBLY_FEE)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
