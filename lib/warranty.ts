// lib/warranty.ts
// Comprehensive Zen PCs Warranty & Service Lifecycle Management Engine

export interface WarrantyMetadata {
  servicesClaimed?: number;
  lastServiceDate?: string | null;
  notes?: string;
}

export interface WarrantyRecord {
  orderId: number;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  orderTotal: number;
  orderStatus: string;
  createdAt: string;
  items: Array<{ id?: number; name: string; quantity: number; price: number }>;

  // Core status
  isActive: boolean;
  isPending: boolean;
  isExpired: boolean;
  isCancelled: boolean;

  // Timestamps
  startDate: Date | null;
  endDate: Date | null;
  startDateFormatted: string | null;
  endDateFormatted: string | null;

  // Duration metrics
  daysRemaining: number;
  yearsRemaining: number;
  yearsElapsed: number;
  percentElapsed: number; // 0 to 100%

  // 1-Year Alert & Service Milestones
  annualServiceDue: boolean;
  serviceMilestoneYear: number | null; // 1, 2, or 3
  servicesTotal: number; // 3
  servicesClaimed: number; // 0 to 3
  servicesRemaining: number;
  unclaimedExpired: boolean; // After 3 years, unclaimed services expire

  statusLabel: string;
  statusBadgeColor: string;
  lastServiceDate?: string | null;
  notes?: string;
}

/**
 * Extracts optional warranty metadata stored in the customer_address field
 * or returns default initial metadata.
 */
export function extractWarrantyMetadata(addressText: string = ""): WarrantyMetadata {
  try {
    const match = addressText.match(/\[Warranty:\s*(\{[\s\S]*?\})\s*\]/);
    if (match && match[1]) {
      return JSON.parse(match[1]);
    }
  } catch (err) {
    console.error("Error parsing warranty metadata from address:", err);
  }
  return { servicesClaimed: 0, lastServiceDate: null, notes: "" };
}

/**
 * Injects or updates the warranty metadata block inside an address string.
 */
export function injectWarrantyMetadata(
  addressText: string = "",
  metadata: WarrantyMetadata
): string {
  const jsonStr = `[Warranty: ${JSON.stringify(metadata)}]`;
  if (/\[Warranty:\s*\{[\s\S]*?\}\s*\]/.test(addressText)) {
    return addressText.replace(/\[Warranty:\s*\{[\s\S]*?\}\s*\]/, jsonStr);
  }
  return `${addressText.trim()}\n\n${jsonStr}`;
}

/**
 * Calculates complete warranty lifecycle details for an order
 */
export function calculateWarrantyRecord(order: {
  id: number;
  user_id?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_address?: string;
  total?: number;
  status?: string;
  created_at: string;
  items?: Array<{ id?: number; name: string; quantity: number; price: number }>;
}): WarrantyRecord {
  const status = (order.status || "").toLowerCase();
  const isCancelled = status.includes("cancel");

  const isShippedOrCompleted =
    !isCancelled &&
    (status.includes("shipped") ||
      status.includes("complete") ||
      status.includes("delivered") ||
      status.includes("transit") ||
      status.includes("dispatch"));

  const rawAddress = order.customer_address || "";
  const metadata = extractWarrantyMetadata(rawAddress);
  const servicesClaimed = Math.min(3, Math.max(0, metadata.servicesClaimed || 0));

  const baseRecord: WarrantyRecord = {
    orderId: order.id,
    userId: order.user_id,
    customerName: order.customer_name || "Valued Customer",
    customerPhone: order.customer_phone || "Not specified",
    customerAddress: rawAddress,
    orderTotal: order.total || 0,
    orderStatus: order.status || "Pending",
    createdAt: order.created_at,
    items: order.items || [],
    isActive: false,
    isPending: false,
    isExpired: false,
    isCancelled,
    startDate: null,
    endDate: null,
    startDateFormatted: null,
    endDateFormatted: null,
    daysRemaining: 0,
    yearsRemaining: 0,
    yearsElapsed: 0,
    percentElapsed: 0,
    annualServiceDue: false,
    serviceMilestoneYear: null,
    servicesTotal: 3,
    servicesClaimed,
    servicesRemaining: Math.max(0, 3 - servicesClaimed),
    unclaimedExpired: false,
    statusLabel: "Pending Dispatch",
    statusBadgeColor: "border-amber-500/40 bg-amber-950/40 text-amber-400",
    lastServiceDate: metadata.lastServiceDate,
    notes: metadata.notes,
  };

  if (isCancelled) {
    return {
      ...baseRecord,
      statusLabel: "Warranty Void (Cancelled)",
      statusBadgeColor: "border-red-500/40 bg-red-950/40 text-red-400",
    };
  }

  if (!isShippedOrCompleted) {
    return {
      ...baseRecord,
      isPending: true,
      statusLabel: "Activates Upon Delivery",
      statusBadgeColor: "border-amber-500/40 bg-amber-950/40 text-amber-300",
    };
  }

  // Warranty is activated
  const rawStart = new Date(order.created_at);
  const startDate = isNaN(rawStart.getTime()) ? new Date() : rawStart;

  const endDate = new Date(startDate);
  endDate.setFullYear(endDate.getFullYear() + 3);

  const now = new Date();
  const elapsedMs = Math.max(0, now.getTime() - startDate.getTime());
  const totalMs = Math.max(1, endDate.getTime() - startDate.getTime());
  const yearsElapsed = elapsedMs / (1000 * 60 * 60 * 24 * 365.25);

  const isExpired = now.getTime() >= endDate.getTime();
  const daysRemaining = isExpired
    ? 0
    : Math.max(0, Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
  const yearsRemaining = isExpired ? 0 : +(daysRemaining / 365).toFixed(1);
  const percentElapsed = isExpired ? 100 : Math.min(100, Math.round((elapsedMs / totalMs) * 100));

  const startDateFormatted = startDate.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const endDateFormatted = endDate.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Annual service milestone calculations:
  // - After 1 full year (yearsElapsed >= 1) and < 3 years: Year 1 / Year 2 service recommended
  // - After 3 years: unclaimed services expire
  let annualServiceDue = false;
  let serviceMilestoneYear: number | null = null;
  let unclaimedExpired = false;

  if (isExpired) {
    unclaimedExpired = servicesClaimed < 3;
  } else {
    if (yearsElapsed >= 2) {
      serviceMilestoneYear = 2;
      annualServiceDue = servicesClaimed < 2;
    } else if (yearsElapsed >= 1) {
      serviceMilestoneYear = 1;
      annualServiceDue = servicesClaimed < 1;
    }
  }

  let statusLabel = "Active (3-Year Coverage)";
  let statusBadgeColor = "border-emerald-500/40 bg-emerald-950/50 text-emerald-300";

  if (isExpired) {
    statusLabel = "3-Year Term Expired";
    statusBadgeColor = "border-zinc-700 bg-zinc-900 text-zinc-400";
  } else if (annualServiceDue) {
    statusLabel = `Annual Service Due (Year ${serviceMilestoneYear})`;
    statusBadgeColor = "border-orange-500/50 bg-orange-950/40 text-orange-300 animate-pulse";
  }

  return {
    ...baseRecord,
    isActive: !isExpired,
    isPending: false,
    isExpired,
    startDate,
    endDate,
    startDateFormatted,
    endDateFormatted,
    daysRemaining,
    yearsRemaining,
    yearsElapsed: +yearsElapsed.toFixed(2),
    percentElapsed,
    annualServiceDue,
    serviceMilestoneYear,
    servicesRemaining: isExpired ? 0 : Math.max(0, 3 - servicesClaimed),
    unclaimedExpired,
    statusLabel,
    statusBadgeColor,
  };
}
