import type { SupabaseClient } from "@supabase/supabase-js";

export interface ByopPart {
  id: number;
  submission_id?: number;
  category: string;
  raw_text: string;
}

export interface ByopSubmission {
  id: number;
  user_id?: string | null;
  status: string;
  wants_os: boolean;
  os_choice: string | null;
  total_fee: number | null;
  created_at: string;
  parts: ByopPart[];
  adminNote: string;
}

export const BYOP_ASSEMBLY_FEE = 5000;

export const BYOP_STATUSES = [
  "pending review",
  "approved - waiting for parts",
  "parts received",
  "assembling & testing",
  "paid & confirmed",
  "completed",
  "rejected",
];

export const BYOP_STAGES = [
  "Submitted for Review",
  "Eligible & Waiting for Parts",
  "Parts Received & Bench Testing",
  "Paid & Ready in Orders",
] as const;

export function classifyByopStatus(status: string) {
  const st = (status || "pending review").toLowerCase();
  const isRejected = st.includes("reject");
  const isPaidOrActive =
    !isRejected &&
    (st.includes("paid") ||
      st.includes("confirmed") ||
      st.includes("assembl") ||
      st.includes("stress") ||
      st.includes("shipped") ||
      st.includes("completed"));
  const isWaitingForParts =
    !isRejected &&
    !isPaidOrActive &&
    (st.includes("waiting") || st.includes("approved"));
  const isPending = !isRejected && !isPaidOrActive && !isWaitingForParts;

  return { isRejected, isPaidOrActive, isWaitingForParts, isPending };
}

export function getByopStageIndex(status: string): number {
  const st = (status || "").toLowerCase();
  if (st.includes("reject")) return -1;
  if (st.includes("completed") || st.includes("shipped") || st.includes("paid") || st.includes("confirmed")) {
    return 3;
  }
  if (st.includes("received") || st.includes("assembl") || st.includes("stress")) {
    return 2;
  }
  if (st.includes("waiting") || st.includes("approved")) {
    return 1;
  }
  return 0;
}

export function getByopStatusBadgeClass(status: string): string {
  const { isRejected, isWaitingForParts, isPending } = classifyByopStatus(status);
  if (isRejected) return "border-red-500/40 bg-red-950/40 text-red-400";
  if (isWaitingForParts) return "border-emerald-500/40 bg-emerald-950/40 text-emerald-300";
  if (isPending) return "border-amber-500/40 bg-amber-950/40 text-amber-300";
  return "border-sky-500/40 bg-sky-950/40 text-sky-300";
}

export async function addByopSubmissionToCart(
  supabase: SupabaseClient,
  userId: string,
  sub: Pick<ByopSubmission, "id" | "wants_os" | "os_choice" | "total_fee">
): Promise<{ ok: boolean; error?: string }> {
  const osSuffix = sub.wants_os && sub.os_choice ? ` + ${sub.os_choice}` : "";
  const itemName = `BYOP Assembly Service (#${sub.id}${osSuffix})`;

  const { data: existing, error: fetchErr } = await supabase
    .from("cart_items")
    .select("id")
    .eq("user_id", userId)
    .ilike("name", `%#${sub.id}%`)
    .maybeSingle();

  if (fetchErr) {
    return { ok: false, error: fetchErr.message };
  }

  if (!existing) {
    const { error: insertErr } = await supabase.from("cart_items").insert({
      user_id: userId,
      name: itemName,
      price: sub.total_fee || BYOP_ASSEMBLY_FEE,
      quantity: 1,
    });
    if (insertErr) {
      return { ok: false, error: insertErr.message };
    }
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("zen-cart-updated"));
  }
  return { ok: true };
}
