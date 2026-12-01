// app/bring-your-parts/page.tsx
"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import {
  Wrench,
  Plus,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Clock,
  XCircle,
  Truck,
  MessageSquare,
  AlertTriangle,
  CreditCard,
  ArrowRight,
} from "lucide-react";

const supabase = createClient();

const CATEGORIES = [
  { key: "processor", label: "Processor" },
  { key: "motherboard", label: "Motherboard" },
  { key: "memory", label: "Memory" },
  { key: "graphics_card", label: "Graphics Card" },
  { key: "storage", label: "Storage" },
  { key: "power_supply", label: "Power Supply" },
  { key: "cooling", label: "Cooling" },
  { key: "case", label: "Case" },
] as const;

type DraftPart = {
  id: number;
  category: string;
  rawText: string;
};

interface MySubmission {
  id: number;
  wants_os: boolean;
  os_choice: string | null;
  total_fee: number;
  status: string;
  created_at: string;
  parts: Array<{ id: number; category: string; raw_text: string }>;
  adminNote: string;
}

const OS_OPTIONS = [
  { key: "linux", label: "Linux", priceLabel: "Free", price: 0 },
  { key: "windows11", label: "Windows 11", priceLabel: "+ ₹299", price: 299 },
  { key: "windows11_pro", label: "Windows 11 Pro", priceLabel: "+ ₹399", price: 399 },
] as const;

const ASSEMBLY_FEE = 5000;

export default function BringYourOwnPartsPage() {
  const { user, signInWithGoogle } = useAuth();
  const { showToast } = useFeedback();
  const router = useRouter();
  const [payingSubId, setPayingSubId] = useState<number | null>(null);

  const [category, setCategory] = useState<string>(CATEGORIES[0].key);
  const [partText, setPartText] = useState("");
  const [parts, setParts] = useState<DraftPart[]>([]);
  const [nextId, setNextId] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [osChoice, setOsChoice] = useState<string>(OS_OPTIONS[0].key);
  const [wantsOs, setWantsOs] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showSignInPrompt, setShowSignInPrompt] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [mySubmissions, setMySubmissions] = useState<MySubmission[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);

  async function loadMySubmissions(userId: string) {
    setLoadingSubmissions(true);
    const { data: subs } = await supabase
      .from("custom_build_submissions")
      .select("id, wants_os, os_choice, total_fee, status, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (!subs || subs.length === 0) {
      setMySubmissions([]);
      setLoadingSubmissions(false);
      return;
    }

    const subIds = subs.map((s) => s.id);
    const { data: partsData } = await supabase
      .from("custom_build_parts")
      .select("id, submission_id, category, raw_text")
      .in("submission_id", subIds);

    const formatted: MySubmission[] = subs.map((s) => {
      const allParts = (partsData ?? []).filter((p) => p.submission_id === s.id);
      const noteRow = allParts.find((p) => p.category === "__admin_note__");
      return {
        ...s,
        parts: allParts.filter((p) => p.category !== "__admin_note__"),
        adminNote: noteRow?.raw_text || "",
      };
    });

    setMySubmissions(formatted);
    setLoadingSubmissions(false);
  }

  useEffect(() => {
    if (user?.id) {
      Promise.resolve().then(() => loadMySubmissions(user.id));
    } else {
      Promise.resolve().then(() => setMySubmissions([]));
    }
  }, [user]);

  const categoriesCovered = new Set(parts.map((p) => p.category)).size;
  const progressPercent = Math.round((categoriesCovered / CATEGORIES.length) * 100);

  const osFee = wantsOs ? OS_OPTIONS.find((o) => o.key === osChoice)?.price ?? 0 : 0;
  const totalFee = ASSEMBLY_FEE + osFee;

  function handleAddPart() {
    const trimmed = partText.trim();

    if (trimmed.length === 0) {
      setError("Type a part name before adding it.");
      return;
    }

    const newPart: DraftPart = { id: nextId, category, rawText: trimmed };

    setParts((prev) => [...prev, newPart]);
    setNextId((prev) => prev + 1);
    setPartText("");
    setError(null);
  }

  function handleRemovePart(id: number) {
    setParts((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleProceedToCheckout(sub: MySubmission) {
    if (!user) {
      setShowSignInPrompt(true);
      return;
    }

    setPayingSubId(sub.id);
    const osSuffix = sub.wants_os && sub.os_choice ? ` + ${sub.os_choice}` : "";
    const itemName = `BYOP Assembly Service (#${sub.id}${osSuffix})`;

    // Check if already in cart for this submission
    const { data: existing } = await supabase
      .from("cart_items")
      .select("id")
      .eq("user_id", user.id)
      .ilike("name", `%#${sub.id}%`)
      .maybeSingle();

    if (!existing) {
      const { error: cartErr } = await supabase.from("cart_items").insert({
        user_id: user.id,
        name: itemName,
        price: sub.total_fee || ASSEMBLY_FEE,
        quantity: 1,
      });

      if (cartErr) {
        setPayingSubId(null);
        showToast("Could not add BYOP service to checkout: " + cartErr.message, "error");
        return;
      }
    }

    if (typeof window !== "undefined") window.dispatchEvent(new Event("zen-cart-updated"));
    setPayingSubId(null);
    router.push("/checkout");
  }

  async function handleSubmit() {
    if (parts.length === 0) {
      setError("Add at least one part before submitting.");
      return;
    }

    if (!user) {
      setShowSignInPrompt(true);
      return;
    }

    setSubmitting(true);

    const osSelection = wantsOs ? OS_OPTIONS.find((o) => o.key === osChoice) : null;

    const { data: submission, error: submissionError } = await supabase
      .from("custom_build_submissions")
      .insert({
        user_id: user.id,
        wants_os: wantsOs,
        os_choice: osSelection ? osSelection.label : null,
        os_fee: osFee,
        assembly_fee: ASSEMBLY_FEE,
        total_fee: totalFee,
        status: "pending review",
      })
      .select()
      .single();

    if (submissionError) {
      setSubmitting(false);
      setError(`Couldn't submit build request: ${submissionError.message}`);
      return;
    }

    const rows = parts.map((part) => ({
      submission_id: submission.id,
      category: part.category,
      raw_text: part.rawText,
    }));

    const { error: partsError } = await supabase
      .from("custom_build_parts")
      .insert(rows);

    setSubmitting(false);

    if (partsError) {
      setError(`Couldn't save parts: ${partsError.message}`);
      return;
    }

    setParts([]);
    setSubmittedSuccess(true);
    loadMySubmissions(user.id);
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-zinc-950 via-black to-black py-7">
        <div className="pointer-events-none absolute top-0 right-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.14)_0%,transparent_70%)]" />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500">
              <Wrench className="h-4 w-4" />
              <span>BYOP White-Glove Atelier Service</span>
            </div>
            <Link
              href="/bring-your-parts/requests"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-bold text-white transition hover:border-red-500"
            >
              <span>My BYOP Requests{mySubmissions.length > 0 ? ` (${mySubmissions.length})` : ""}</span>
              <ArrowRight className="h-3.5 w-3.5 text-red-400" />
            </Link>
          </div>

          <h1 className="mt-1.5 text-2xl font-black text-white sm:text-4xl">
            Bring Your <span className="text-red-500">Own Parts</span>
          </h1>

          <p className="mt-1 text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
            Already own a GPU, CPU, or rare cabinet? Ship your hardware to our cleanroom lab.
            We verify compatibility, assemble with custom comb wiring, conduct 48h thermal stress
            validation, and safely deliver it back to your doorstep.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-2.5 py-0.5 font-semibold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Includes 1-Year Comprehensive Assembly Warranty
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-950/40 px-2.5 py-0.5 font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              1 Free Service Included (Shipping on customer)
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 max-w-md">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
              <span>Categories Listed</span>
              <span className="text-red-500">{progressPercent}% ({categoriesCovered}/8)</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-900 border border-zinc-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-600 to-red-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        {submittedSuccess ? (
          <div className="rounded-3xl border border-amber-500/30 bg-zinc-950 p-10 text-center shadow-xl">
            <Clock className="mx-auto h-12 w-12 text-amber-400 mb-3" />
            <h2 className="text-2xl font-black text-white">BYOP Request Submitted for Review!</h2>
            <p className="mt-2 text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
              <strong className="text-amber-300">Do not ship or drop off your parts yet.</strong> Our engineering team will verify compatibility and confirm eligibility first — or notify you if the build is not possible.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/bring-your-parts/requests"
                className="rounded-xl bg-red-600 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-red-700"
              >
                Open Dedicated BYOP Tracker
              </Link>
              <button
                type="button"
                onClick={() => setSubmittedSuccess(false)}
                className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-bold text-zinc-200 transition hover:bg-zinc-800"
              >
                Submit Another Build
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
            {/* Left Column: Add Parts Form & Parts List */}
            <div className="space-y-6">
              {/* Add Part Section */}
              <section className="rounded-2xl border border-zinc-800/90 bg-zinc-950 p-5 shadow-xl">
                <div className="border-b border-zinc-800/80 pb-3 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">
                    Step 1
                  </span>
                  <h2 className="text-xl font-black text-white mt-0.5">
                    Register Your Components
                  </h2>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded-xl border border-zinc-800 bg-black/80 px-4 py-2.5 text-xs font-semibold text-white sm:w-48 shadow-inner outline-none focus:border-red-500"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    value={partText}
                    onChange={(e) => setPartText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddPart();
                    }}
                    placeholder="e.g. AMD Ryzen 7 7800X3D or RTX 4080 Super"
                    className="flex-1 rounded-xl border border-zinc-800 bg-black/80 px-4 py-2.5 text-xs text-white placeholder-zinc-600 shadow-inner outline-none focus:border-red-500"
                  />

                  <button
                    type="button"
                    onClick={handleAddPart}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 shadow-md shadow-red-950/40"
                  >
                    <Plus className="h-4 w-4" /> Add Part
                  </button>
                </div>

                {error && <p className="mt-3 text-xs text-red-500">{error}</p>}

                {/* Added Parts List */}
                <div className="mt-6 space-y-2.5">
                  {parts.length === 0 ? (
                    <div className="rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-6 text-center text-xs text-zinc-500">
                      No parts added yet. Select a category above and enter your hardware model.
                    </div>
                  ) : (
                    parts.map((part, index) => {
                      const label =
                        CATEGORIES.find((c) => c.key === part.category)?.label ??
                        part.category;

                      return (
                        <div
                          key={part.id}
                          className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3.5 text-xs transition hover:border-zinc-700"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-zinc-800 bg-black text-[10px] font-bold text-zinc-400">
                              0{index + 1}
                            </span>
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-red-500 block">
                                {label}
                              </span>
                              <strong className="text-white text-xs">{part.rawText}</strong>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemovePart(part.id)}
                            className="text-zinc-500 hover:text-red-400 p-1.5 transition"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>

              {/* OS Selection Section */}
              <section className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 sm:p-8 shadow-xl">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wantsOs}
                    onChange={(e) => setWantsOs(e.target.checked)}
                    className="h-4 w-4 accent-red-600 rounded"
                  />
                  <span className="text-sm font-bold text-white">
                    Pre-install Operating System & Driver Suites
                  </span>
                </label>
                <p className="mt-1 text-xs text-zinc-400 pl-7">
                  Leave unchecked if you prefer bare-metal delivery or wish to install your own OS.
                </p>

                {wantsOs && (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 pl-7">
                    {OS_OPTIONS.map((option) => (
                      <label
                        key={option.key}
                        className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-3.5 transition ${
                          osChoice === option.key
                            ? "border-red-600 bg-red-950/20 shadow-md shadow-red-950/40"
                            : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="os"
                            checked={osChoice === option.key}
                            onChange={() => setOsChoice(option.key)}
                            className="h-3.5 w-3.5 accent-red-600"
                          />
                          <span className="text-xs font-bold text-white">
                            {option.label}
                          </span>
                        </span>
                        <span
                          className={`text-[11px] font-semibold pl-5.5 ${
                            option.price === 0 ? "text-emerald-400" : "text-red-400"
                          }`}
                        >
                          {option.priceLabel}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Build Checklist & Assembly Quote */}
            <div className="space-y-6">
              <section className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 shadow-xl sticky top-24">
                <div className="border-b border-zinc-800/80 pb-4 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">
                    Quote Summary
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    Cleanroom Labor & Testing
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  {CATEGORIES.map((c) => {
                    const match = parts.find((p) => p.category === c.key);
                    return (
                      <div key={c.key} className="flex items-center justify-between">
                        <span className="text-zinc-400 flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              match ? "bg-emerald-400" : "bg-zinc-700"
                            }`}
                          />
                          {c.label}
                        </span>
                        <span className={`text-[11px] truncate max-w-[130px] font-medium ${match ? "text-white" : "text-zinc-600"}`}>
                          {match ? match.rawText : "Pending"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-zinc-800/80 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Assembly & Testing Fee:</span>
                    <span className="font-bold text-white">₹{ASSEMBLY_FEE.toLocaleString("en-IN")}</span>
                  </div>
                  {wantsOs && (
                    <div className="flex justify-between text-zinc-400">
                      <span>OS Provisioning:</span>
                      <span className="font-bold text-white">₹{osFee.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-baseline border-t border-zinc-800/80 pt-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                      Total Labor Fee:
                    </span>
                    <span className="text-xl font-black text-red-500">
                      ₹{totalFee.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="mt-6 w-full rounded-xl bg-red-600 py-3 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-50 shadow-md shadow-red-950/40"
                >
                  {submitting ? "Submitting Request…" : "Transmit Build Request"}
                </button>

                {!user && (
                  <p className="mt-3 text-center text-[10px] text-zinc-500">
                    Sign-in required to reserve lab bench space
                  </p>
                )}

                <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-emerald-400">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>Includes 1-Year Comprehensive Assembly Warranty</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <Sparkles className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span>Includes 1 Free Service (Deep-Clean & Thermal Tune-up; shipping on customer)</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-tight">
                    Customer-supplied parts retain their original manufacturer warranties. Zen PCs guarantees assembly workmanship, cable comb routing, and cleanroom diagnostics.
                  </p>
                </div>

                <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 text-[11px] text-amber-200/90 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                  <span>
                    <strong>Important:</strong> Ship or drop off your parts at a Zen PCs authorized center <strong>only after</strong> our team confirms your build is eligible.
                  </span>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* My BYOP Requests & Eligibility Tracker */}
        {user && (
          <section className="mt-8 rounded-2xl border border-zinc-800/90 bg-zinc-950 p-5 sm:p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">
                  Live Eligibility &amp; Bench Status
                </span>
                <h2 className="text-lg font-black text-white">
                  My BYOP Build Requests
                </h2>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-bold text-zinc-300">
                  {mySubmissions.length} Request{mySubmissions.length === 1 ? "" : "s"}
                </span>
                <Link
                  href="/bring-your-parts/requests"
                  className="inline-flex items-center gap-1 rounded-full border border-red-500/40 bg-red-950/30 px-3 py-1 text-xs font-bold text-red-300 hover:bg-red-950/50"
                >
                  Full Tracker <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {loadingSubmissions ? (
              <p className="text-xs text-zinc-400">Loading your BYOP requests...</p>
            ) : mySubmissions.length === 0 ? (
              <p className="text-xs text-zinc-500">
                You haven&apos;t submitted any Bring Your Own Parts requests yet.
              </p>
            ) : (
              <div className="space-y-4">
                {mySubmissions.map((sub) => {
                  const st = (sub.status || "pending review").toLowerCase();
                  const isPaidOrActive =
                    st.includes("paid") ||
                    st.includes("confirmed") ||
                    st.includes("assembl") ||
                    st.includes("stress") ||
                    st.includes("shipped") ||
                    st.includes("completed");
                  const isWaitingForParts =
                    !isPaidOrActive && (st.includes("waiting") || st.includes("approved"));
                  const isRejected = st.includes("reject");
                  const isPending = st.includes("pending");

                  return (
                    <div
                      key={sub.id}
                      className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-white">
                            BYOP Request #{sub.id}
                          </span>
                          <span className="ml-2 text-[11px] text-zinc-500">
                            {new Date(sub.created_at).toLocaleDateString("en-IN")}
                          </span>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            isRejected
                              ? "border-red-500/40 bg-red-950/40 text-red-400"
                              : isWaitingForParts
                              ? "border-emerald-500/40 bg-emerald-950/40 text-emerald-300"
                              : isPending
                              ? "border-amber-500/40 bg-amber-950/40 text-amber-300"
                              : "border-sky-500/40 bg-sky-950/40 text-sky-300"
                          }`}
                        >
                          {sub.status}
                        </span>
                      </div>

                      {/* Eligibility Gate Banner */}
                      {isPending && (
                        <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 text-xs text-amber-200">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                          <span>
                            <strong>Under Compatibility Review:</strong> Please wait for our team to confirm eligibility before shipping or dropping off your parts.
                          </span>
                        </div>
                      )}

                      {isWaitingForParts && (
                        <div className="flex flex-col gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-3.5 text-xs text-emerald-200 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-2">
                            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <div>
                              <strong className="block text-emerald-300">
                                ✅ Build Eligible &amp; Confirmed — Ready for Payment &amp; Parts!
                              </strong>
                              <span className="mt-0.5 block text-[11px] text-zinc-300">
                                Complete payment &amp; enter your return shipping address at checkout, then ship/drop off your parts at our authorized Zen PCs center (Quote #{sub.id}).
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
                              {payingSubId === sub.id
                                ? "Opening Checkout..."
                                : `Pay ₹${(sub.total_fee || ASSEMBLY_FEE).toLocaleString("en-IN")} & Confirm Order`}
                            </span>
                          </button>
                        </div>
                      )}

                      {isPaidOrActive && (
                        <div className="flex flex-col gap-3 rounded-xl border border-sky-500/40 bg-sky-950/25 p-3.5 text-xs text-sky-200 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                            <div>
                              <strong className="block text-sky-300">
                                Order Confirmed in Orders Portal
                              </strong>
                              <span className="mt-0.5 block text-[11px] text-zinc-300">
                                Track cleanroom assembly, 48h stress testing, return shipping address, and your GST invoice in Orders.
                              </span>
                            </div>
                          </div>
                          <Link
                            href="/orders"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-900/40 px-4 py-2 text-xs font-bold text-white hover:bg-sky-800/50"
                          >
                            <span>View in Orders</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}

                      {isRejected && (
                        <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-950/25 p-3 text-xs text-red-300">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                          <span>
                            <strong>Build Not Possible (Rejected):</strong> This configuration could not be approved for assembly. Do not ship your parts.
                          </span>
                        </div>
                      )}

                      {sub.adminNote && (
                        <div className="flex items-start gap-2 rounded-xl border border-zinc-700 bg-black/60 p-3 text-xs">
                          <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                              Message from Zen PCs Team
                            </span>
                            <p className="mt-0.5 text-zinc-200">{sub.adminNote}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {sub.parts.map((p) => (
                          <span
                            key={p.id}
                            className="rounded-lg border border-zinc-800 bg-black px-2.5 py-1 text-[11px] text-zinc-300"
                          >
                            <span className="text-zinc-500">{p.category}:</span> {p.raw_text}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Sign-in Modal */}
      {showSignInPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs px-4">
          <div className="w-full max-w-sm rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
            <h3 className="text-base font-bold text-white">
              Sign In to Reserve Lab Bench
            </h3>
            <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
              An account is required so we can link your incoming shipments, track diagnostics,
              and share live progress.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSignInPrompt(false)}
                className="rounded-xl border border-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  signInWithGoogle();
                  setShowSignInPrompt(false);
                }}
                className="rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-700 shadow-md shadow-red-950/40"
              >
                Continue with Google
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
