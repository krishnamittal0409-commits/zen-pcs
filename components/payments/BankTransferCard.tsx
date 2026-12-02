// components/payments/BankTransferCard.tsx
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useFeedback } from "@/context/FeedbackContext";
import { Building2, Check, Copy, ExternalLink, Send } from "lucide-react";

const supabase = createClient();

interface BankTransferCardProps {
  orderId: number;
  amount: number;
  status: string;
  customerAddress: string;
  onUpdated?: (nextStatus: string, nextAddress: string) => void;
}

const BANK_DETAILS = {
  beneficiary: "Zen PCs Hardware Lab",
  accountNumber: "50200084912041",
  ifsc: "HDFC0001248",
  bankName: "HDFC Bank (Current Account)",
  upiId: "zenpcs@hdfcbank",
};

/** Extract any submitted UTR/reference from order metadata if present. */
export function extractBankUtr(addressText: string = ""): string {
  const match = addressText.match(/Ref\/UTR:\s*([^\]|\n]+)/i);
  return match ? match[1].trim() : "";
}

/** Check if an order is awaiting zero-fee NEFT/RTGS/IMPS/UPI verification or UTR submission. */
export function isBankTransferOrder(status: string = "", customerAddress: string = ""): boolean {
  const s = status.toLowerCase();
  const a = customerAddress.toLowerCase();
  return (
    s.includes("neft") ||
    s.includes("utr") ||
    s.includes("pending verification") ||
    a.includes("zero-fee neft")
  );
}

/** Displays copyable NEFT/RTGS/IMPS bank details, UPI deep-link, and UTR submission form. */
export default function BankTransferCard({
  orderId,
  amount,
  status,
  customerAddress,
  onUpdated,
}: BankTransferCardProps) {
  const { showToast } = useFeedback();
  const existingUtr = extractBankUtr(customerAddress);
  const [utrInput, setUtrInput] = useState(existingUtr);
  const [saving, setSaving] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(BANK_DETAILS.upiId)}&pn=${encodeURIComponent(
    "Zen PCs"
  )}&am=${Math.round(amount)}&cu=INR&tn=${encodeURIComponent(`Zen PCs Order #${orderId}`)}`;

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

  async function handleCopy(key: string, val: string) {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      showToast("Could not copy automatically — please copy manually.", "info");
    }
  }

  async function handleSubmitUtr(e: React.FormEvent) {
    e.preventDefault();
    const cleanUtr = utrInput.trim();
    if (!cleanUtr) {
      showToast("Please enter your 12-digit UTR or bank transaction reference.", "error");
      return;
    }

    setSaving(true);
    let updatedAddress = customerAddress || "";
    if (/Ref\/UTR:\s*[^\]|\n]+/i.test(updatedAddress)) {
      updatedAddress = updatedAddress.replace(/Ref\/UTR:\s*[^\]|\n]+/i, `Ref/UTR: ${cleanUtr}`);
    } else if (/\[Payment:[^\]]+\]/i.test(updatedAddress)) {
      updatedAddress = updatedAddress.replace(
        /\[Payment:([^\]]+)\]/i,
        `[Payment:$1 | Ref/UTR: ${cleanUtr}]`
      );
    } else {
      updatedAddress = `${updatedAddress}\n\n[Payment: Zero-Fee NEFT/RTGS/IMPS/UPI | Ref/UTR: ${cleanUtr}]`.trim();
    }

    const nextStatus = "UTR Submitted (Awaiting Admin Verification)";
    const { error } = await supabase
      .from("orders")
      .update({
        status: nextStatus,
        customer_address: updatedAddress,
      })
      .eq("id", orderId);

    setSaving(false);

    if (error) {
      showToast("Failed to save UTR reference: " + error.message, "error");
      return;
    }

    showToast("UTR reference submitted! Admin will verify & begin assembly shortly.", "success");
    onUpdated?.(nextStatus, updatedAddress);
  }

  const isVerifiedAlready =
    status.toLowerCase().includes("confirmed") ||
    status.toLowerCase().includes("paid") ||
    status.toLowerCase().includes("assembly") ||
    status.toLowerCase().includes("shipped") ||
    status.toLowerCase().includes("delivered");

  if (isVerifiedAlready) return null;

  return (
    <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/15 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-white">
            Zero-Fee NEFT / RTGS / IMPS / UPI Settlement Details
          </h3>
        </div>
        <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
          0% Gateway Fee • Amount: {formattedAmount}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
        {[
          { key: "beneficiary", label: "Beneficiary Name", value: BANK_DETAILS.beneficiary },
          { key: "account", label: "Account Number", value: BANK_DETAILS.accountNumber },
          { key: "ifsc", label: "IFSC Code", value: BANK_DETAILS.ifsc },
          { key: "upi", label: "UPI ID (0% Fee)", value: BANK_DETAILS.upiId },
        ].map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-black/60 px-3 py-2.5"
          >
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                {item.label}
              </span>
              <strong className="font-mono text-xs text-white truncate block">{item.value}</strong>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(item.key, item.value)}
              className="shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-300 hover:border-emerald-500 hover:text-white"
              title={`Copy ${item.label}`}
            >
              {copiedKey === item.key ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={upiDeepLink}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-600/20 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-600/30 transition"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Open UPI App ({formattedAmount})
        </a>
        <span className="text-[11px] text-zinc-400">
          Bank: <strong className="text-zinc-200">{BANK_DETAILS.bankName}</strong>
        </span>
      </div>

      {/* Submit UTR Form */}
      <form onSubmit={handleSubmitUtr} className="pt-2 border-t border-emerald-500/20 space-y-2">
        <label className="block text-[11px] font-bold text-zinc-300">
          {existingUtr
            ? `Submitted UTR / Reference ID: ${existingUtr} (update below if needed)`
            : "Already transferred? Paste your UTR / IMPS / UPI Reference ID for instant verification:"}
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={utrInput}
            onChange={(e) => setUtrInput(e.target.value)}
            placeholder="e.g. 433819204812 or HDFC-NEFT-8821"
            className="flex-1 rounded-xl border border-zinc-700 bg-black px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            {saving ? "Saving..." : existingUtr ? "Update UTR" : "Submit UTR"}
          </button>
        </div>
      </form>
    </div>
  );
}
