// lib/warranty.ts
// Comprehensive Zen PCs Warranty & Service Lifecycle Management Engine

import { detectOrderFulfillmentType } from "./order-pipeline";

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
  isBYOP: boolean;
  isComponentOnly: boolean;
  warrantyYears: number;
  warrantyTypeLabel: string;
  serviceTermsSummary: string;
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

  // Service Milestones & Alerts
  annualServiceDue: boolean;
  serviceMilestoneYear: number | null; // 1, 2, or 3
  servicesTotal: number; // 1 for BYOP, 3 for full builds
  servicesClaimed: number; // 0 to servicesTotal
  servicesRemaining: number;
  unclaimedExpired: boolean; // After warranty term, unclaimed services expire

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

  const fulfillmentType = detectOrderFulfillmentType(order.items || [], rawAddress);
  const isBYOP =
    (order.items || []).some((item) => {
      const n = (item.name || "").toLowerCase();
      return (
        n.includes("byop") ||
        n.includes("bring your own parts") ||
        n.includes("assembly fee") ||
        n.includes("parts assembly") ||
        n.includes("atelier service")
      );
    }) ||
    rawAddress.toLowerCase().includes("[byop]") ||
    rawAddress.toLowerCase().includes("byop");

  const isComponentOnly = fulfillmentType === "component" && !isBYOP;
  const warrantyYears = isComponentOnly ? 0 : isBYOP ? 1 : 3;
  const servicesTotal = isComponentOnly ? 0 : isBYOP ? 1 : 3;
  const servicesClaimed = Math.min(servicesTotal, Math.max(0, metadata.servicesClaimed || 0));

  const warrantyTypeLabel = isComponentOnly
    ? "Manufacturer / Brand Direct Warranty"
    : isBYOP
    ? "Includes 1-Year Comprehensive Assembly Warranty"
    : "Zen PCs 3-Year Hardware Warranty & Protection";
  const serviceTermsSummary = isComponentOnly
    ? "Serviced directly by the component manufacturer / brand (not Zen PCs)"
    : isBYOP
    ? "1 Free Service (Deep Clean & Thermal Tune-Up included within 1 year; shipping on customer)"
    : "3 Free Annual Services (Thermal Repaste & Cleanroom Service; shipping on customer)";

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
    isBYOP,
    isComponentOnly,
    warrantyYears,
    warrantyTypeLabel,
    serviceTermsSummary,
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
    servicesTotal,
    servicesClaimed,
    servicesRemaining: Math.max(0, servicesTotal - servicesClaimed),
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

  if (isComponentOnly) {
    return {
      ...baseRecord,
      statusLabel: "Manufacturer Warranty (OEM)",
      statusBadgeColor: "border-zinc-700 bg-zinc-900 text-zinc-300",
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
  endDate.setFullYear(endDate.getFullYear() + warrantyYears);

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
  let annualServiceDue = false;
  let serviceMilestoneYear: number | null = null;
  let unclaimedExpired = false;

  if (isExpired) {
    unclaimedExpired = servicesClaimed < servicesTotal;
  } else {
    if (isBYOP) {
      serviceMilestoneYear = 1;
      // Remind if 6+ months have passed and the 1 free service has not been claimed yet
      if (yearsElapsed >= 0.5 && servicesClaimed < 1) {
        annualServiceDue = true;
      }
    } else {
      if (yearsElapsed >= 2) {
        serviceMilestoneYear = 2;
        annualServiceDue = servicesClaimed < 2;
      } else if (yearsElapsed >= 1) {
        serviceMilestoneYear = 1;
        annualServiceDue = servicesClaimed < 1;
      }
    }
  }

  let statusLabel = isBYOP ? "Active (1-Year Assembly Warranty)" : "Active (3-Year Coverage)";
  let statusBadgeColor = "border-emerald-500/40 bg-emerald-950/50 text-emerald-300";

  if (isExpired) {
    statusLabel = isBYOP ? "1-Year Assembly Term Expired" : "3-Year Term Expired";
    statusBadgeColor = "border-zinc-700 bg-zinc-900 text-zinc-400";
  } else if (annualServiceDue) {
    statusLabel = isBYOP ? "Free Assembly Service Due" : `Annual Service Due (Year ${serviceMilestoneYear})`;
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
    servicesRemaining: isExpired ? 0 : Math.max(0, servicesTotal - servicesClaimed),
    unclaimedExpired,
    statusLabel,
    statusBadgeColor,
  };
}
