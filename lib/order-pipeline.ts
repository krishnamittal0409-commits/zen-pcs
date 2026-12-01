// lib/order-pipeline.ts
// Determines fulfillment pipeline type (Custom Build vs Ready PC vs Standalone Component)
// and maps order statuses to the appropriate tracking stages.

export type OrderFulfillmentType = "custom_build" | "ready_pc" | "component";

export interface PipelineStage {
  key: string;
  label: string;
  desc: string;
}

export interface StageProgress {
  fulfillmentType: OrderFulfillmentType;
  stages: PipelineStage[];
  currentStageIndex: number; // -1 for cancelled
  isCancelled: boolean;
  isFullyCompleted: boolean;
  statusLabel: string;
  pipelineTitle: string;
  pipelineNote: string;
}

const CUSTOM_BUILD_STAGES: PipelineStage[] = [
  { key: "confirmed", label: "Confirmed", desc: "Parts Reserved" },
  { key: "assembly", label: "Assembly", desc: "Cleanroom Wiring" },
  { key: "burnin", label: "Stress Test", desc: "48h Thermal Run" },
  { key: "transit", label: "Doorstep Transit", desc: "White-Glove Van" },
  { key: "completed", label: "Completed", desc: "Setup & Benchmarked" },
];

const READY_PC_STAGES: PipelineStage[] = [
  { key: "confirmed", label: "Confirmed", desc: "Unit Allocated & Checked" },
  { key: "shipped", label: "Shipped", desc: "Express Insured Courier" },
  { key: "completed", label: "Delivered", desc: "Delivered & Verified" },
];

const COMPONENT_STAGES: PipelineStage[] = [
  { key: "confirmed", label: "Confirmed", desc: "Component Packed & Sealed" },
  { key: "shipped", label: "Shipped", desc: "Dispatched at Latest Window" },
  { key: "completed", label: "Delivered", desc: "Delivered & Verified" },
];

const READY_PC_NAMES = ["zen starter", "zen pro", "zen horizon", "zen ultra", "zen apex"];

export function detectOrderFulfillmentType(
  items: Array<{ name: string }> = [],
  customerAddress: string = ""
): OrderFulfillmentType {
  const addrLower = customerAddress.toLowerCase();
  if (addrLower.includes("[byop]") || addrLower.includes("byop")) {
    return "custom_build";
  }

  let hasReadyPC = false;

  for (const item of items) {
    const n = (item.name || "").toLowerCase();
    if (
      n.includes("custom pc build") ||
      n.includes("custom build") ||
      n.includes("byop") ||
      n.includes("bring your own parts") ||
      n.includes("assembly fee") ||
      n.includes("parts assembly") ||
      n.includes("atelier service")
    ) {
      return "custom_build";
    }

    if (
      READY_PC_NAMES.some((pcName) => n.includes(pcName)) ||
      n.includes("ready pc") ||
      n.includes("ready-to-ship") ||
      n.includes("prebuilt")
    ) {
      hasReadyPC = true;
    }
  }

  if (hasReadyPC) {
    return "ready_pc";
  }

  return "component";
}

export function getOrderStageProgress(
  status: string = "",
  items: Array<{ name: string }> = [],
  customerAddress: string = ""
): StageProgress {
  const fulfillmentType = detectOrderFulfillmentType(items, customerAddress);
  const s = status.toLowerCase();

  const stages =
    fulfillmentType === "custom_build"
      ? CUSTOM_BUILD_STAGES
      : fulfillmentType === "ready_pc"
      ? READY_PC_STAGES
      : COMPONENT_STAGES;

  const pipelineTitle =
    fulfillmentType === "custom_build"
      ? "Boutique Assembly Pipeline"
      : fulfillmentType === "ready_pc"
      ? "Ready-to-Ship Fulfillment"
      : "Direct Component Dispatch";

  const pipelineNote =
    fulfillmentType === "custom_build"
      ? "Custom build undergoes cleanroom assembly & 48h thermal stress testing"
      : fulfillmentType === "ready_pc"
      ? "Pre-assembled system — ships directly after order confirmation"
      : "Standalone component — no assembly needed; shipped at the latest dispatch window after confirmation";

  if (s.includes("cancel")) {
    return {
      fulfillmentType,
      stages,
      currentStageIndex: -1,
      isCancelled: true,
      isFullyCompleted: false,
      statusLabel: "Order Cancelled",
      pipelineTitle,
      pipelineNote,
    };
  }

  const lastIndex = stages.length - 1;

  if (s.includes("complete") || s.includes("delivered")) {
    return {
      fulfillmentType,
      stages,
      currentStageIndex: lastIndex,
      isCancelled: false,
      isFullyCompleted: true,
      statusLabel: "Delivered & Verified",
      pipelineTitle,
      pipelineNote,
    };
  }

  if (s.includes("transit") || s.includes("shipped") || s.includes("dispatch")) {
    return {
      fulfillmentType,
      stages,
      currentStageIndex: fulfillmentType === "custom_build" ? 3 : 1,
      isCancelled: false,
      isFullyCompleted: false,
      statusLabel:
        fulfillmentType === "custom_build"
          ? "In Transit / White-Glove Van"
          : "Shipped via Express Courier",
      pipelineTitle,
      pipelineNote,
    };
  }

  if (fulfillmentType === "custom_build") {
    if (s.includes("stress") || s.includes("test") || s.includes("burn")) {
      return {
        fulfillmentType,
        stages,
        currentStageIndex: 2,
        isCancelled: false,
        isFullyCompleted: false,
        statusLabel: "48h Stress Testing",
        pipelineTitle,
        pipelineNote,
      };
    }

    if (s.includes("assembl") || s.includes("wiring") || s.includes("build")) {
      return {
        fulfillmentType,
        stages,
        currentStageIndex: 1,
        isCancelled: false,
        isFullyCompleted: false,
        statusLabel: "Cleanroom Assembly",
        pipelineTitle,
        pipelineNote,
      };
    }
  }

  return {
    fulfillmentType,
    stages,
    currentStageIndex: 0,
    isCancelled: false,
    isFullyCompleted: false,
    statusLabel:
      fulfillmentType === "custom_build"
        ? "Parts Allocated & Confirmed"
        : fulfillmentType === "ready_pc"
        ? "Confirmed • Preparing for Dispatch"
        : "Confirmed • Queued for Latest Dispatch Window",
    pipelineTitle,
    pipelineNote,
  };
}

/**
 * Extracts optional [CustomMsg: "..."] stored inside customer_address.
 */
export function extractCustomOrderMessage(addressText: string = ""): string {
  try {
    const match = addressText.match(/\[CustomMsg:\s*("(?:\\.|[^"\\])*")\s*\]/);
    if (match && match[1]) {
      return JSON.parse(match[1]);
    }
  } catch {
    // ignore malformed metadata
  }
  return "";
}

/**
 * Injects, updates, or removes [CustomMsg: "..."] inside customer_address.
 */
export function injectCustomOrderMessage(addressText: string = "", message: string): string {
  const cleaned = addressText.replace(/\s*\[CustomMsg:\s*"(?:\\.|[^"\\])*"\s*\]/g, "").trim();
  const trimmed = message.trim();
  if (!trimmed) return cleaned;
  return `${cleaned}\n\n[CustomMsg: ${JSON.stringify(trimmed)}]`;
}

/**
 * Strips [Payment: ...], [Warranty: ...], and [CustomMsg: ...] blocks for clean display.
 */
export function stripOrderMetadata(addressText: string = ""): string {
  return addressText
    .replace(/\s*\[Payment:[\s\S]*?\]/gi, "")
    .replace(/\s*\[Warranty:\s*\{[\s\S]*?\}\s*\]/gi, "")
    .replace(/\s*\[CustomMsg:\s*"(?:\\.|[^"\\])*"\s*\]/g, "")
    .trim();
}
