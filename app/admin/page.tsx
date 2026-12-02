// app/admin/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import PaginationBar from "@/components/ui/PaginationBar";
import { extractBankUtr, isBankTransferOrder } from "@/components/payments/BankTransferCard";
import Link from "next/link";
import {
  Package,
  ShieldCheck,
  ShieldAlert,
  Wrench,
  Cpu,
  Sparkles,
  Users,
  Ticket,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  Phone,
  Calendar,
  ArrowRight,
  DollarSign,
  RefreshCw,
  Check,
  Activity,
  MessageSquare,
  Boxes,
} from "lucide-react";
import {
  calculateWarrantyRecord,
  injectWarrantyMetadata,
  extractWarrantyMetadata,
} from "@/lib/warranty";
import { resolveComponentWarranty } from "@/lib/component-warranty";
import {
  detectOrderFulfillmentType,
  extractCustomOrderMessage,
  injectCustomOrderMessage,
  stripOrderMetadata,
} from "@/lib/order-pipeline";
import {
  parseTicketThread,
  appendTicketMessage,
  getLatestMessagePreview,
} from "@/lib/support-chat";

const supabase = createClient();

type Tab = "orders" | "warranties" | "inventory" | "byop" | "components" | "readypcs" | "users" | "tickets";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: number;
  user_id: string;
  status: string;
  total: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  created_at: string;
  items: OrderItem[];
}

interface SubmissionPart {
  id: number;
  category: string;
  raw_text: string;
}

interface Submission {
  id: number;
  user_id: string;
  status: string;
  wants_os: boolean;
  os_choice: string | null;
  os_fee: number;
  assembly_fee: number;
  total_fee: number;
  created_at: string;
  parts: SubmissionPart[];
}

// Matches the real category values stored in your components table.
interface Component {
  id: number;
  name: string;
  category: string;
  price: number;
  mrp?: number | null;
  cost_price?: number | null;
  stock: number;
  active: boolean;
  brand: string | null;
  warranty?: string | null;
  socket: string | null;
  chipset: string | null;
  capacity: string | null;
  speed: string | null;
  wattage: string | null;
  efficiency: string | null;
  form_factor: string | null;
  image_url: string | null;
  benchmark_score: number | null;
}

interface ReadyPC {
  id: number;
  name: string;
  price: number;
  mrp?: number | null;
  cost_price?: number | null;
  badge: string | null;
  image: string | null;
  specs: string[];
  active: boolean;
  created_at: string;
}

interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  email: string | null;
  is_admin: boolean;
  is_head_admin: boolean;
  updated_at: string | null;
}

interface Ticket {
  id: number;
  name: string;
  email: string;
  order_id: string | null;
  category: string;
  message: string;
  status: string;
  attachment_url: string | null;
  created_at: string;
}

const TICKET_CATEGORY_LABELS: Record<string, string> = {
  general: "General Question",
  order_issue: "Order Issue",
  byop: "Bring Your Parts",
  warranty: "Warranty Claim",
};

const TICKET_STATUSES = ["open", "in_progress", "closed"];

const CATEGORIES = [
  "cpu",
  "gpu",
  "motherboard",
  "ram",
  "storage",
  "psu",
  "cooling",
  "thermal_paste",
  "case",
];

const EMPTY_COMPONENT_FORM = {
  name: "",
  category: CATEGORIES[0],
  price: "",
  mrp: "",
  cost_price: "",
  stock: "",
  active: true,
  brand: "",
  warranty: "",
  socket: "",
  chipset: "",
  capacity: "",
  speed: "",
  wattage: "",
  efficiency: "",
  form_factor: "",
  image_url: "",
  benchmark_score: "",
};

const EMPTY_READY_PC_FORM = {
  name: "",
  price: "",
  mrp: "",
  cost_price: "",
  badge: "",
  image: "",
  specs: [] as string[],
  active: true,
};

const CUSTOM_BUILD_STATUSES = [
  "Confirmed",
  "Assembly (Cleanroom Wiring)",
  "Stress Test (48h Thermal Run)",
  "Shipped",
  "Completed",
  "Cancelled",
];

const DIRECT_SHIP_STATUSES = [
  "Confirmed",
  "Shipped",
  "Completed",
  "Cancelled",
];

const ORDER_STATUSES = [
  "Paid (Online - Razorpay)",
  "Pending (Cash on Delivery)",
  "Pending",
  ...CUSTOM_BUILD_STATUSES,
];
const SUBMISSION_STATUSES = [
  "pending review",
  "approved - waiting for parts",
  "paid - waiting for parts",
  "confirmed - waiting for parts",
  "assembling",
  "stress testing",
  "shipped",
  "completed",
  "rejected",
];

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function orderStatusColor(status: string): string {
  switch (status) {
    case "Paid (Online - Razorpay)":
      return "border-emerald-800 bg-emerald-950/40 text-emerald-400";
    case "Pending (Cash on Delivery)":
    case "Pending":
      return "border-yellow-900 bg-yellow-950/40 text-yellow-400";
    case "Confirmed":
      return "border-blue-900 bg-blue-950/40 text-blue-400";
    case "Assembly (Cleanroom Wiring)":
      return "border-amber-900 bg-amber-950/40 text-amber-400";
    case "Stress Test (48h Thermal Run)":
      return "border-orange-900 bg-orange-950/40 text-orange-400";
    case "Shipped":
      return "border-purple-900 bg-purple-950/40 text-purple-400";
    case "Completed":
      return "border-green-900 bg-green-950/40 text-green-400";
    case "Cancelled":
      return "border-red-900 bg-red-950/40 text-red-400";
    default:
      return "border-zinc-800 bg-zinc-900 text-gray-400";
  }
}

function submissionStatusColor(status: string): string {
  switch (status) {
    case "pending review":
    case "pending":
      return "border-yellow-900 bg-yellow-950/40 text-yellow-400";
    case "approved - waiting for parts":
    case "paid - waiting for parts":
    case "confirmed - waiting for parts":
    case "approved":
      return "border-emerald-800 bg-emerald-950/40 text-emerald-400";
    case "assembling":
      return "border-amber-800 bg-amber-950/40 text-amber-400";
    case "stress testing":
      return "border-orange-800 bg-orange-950/40 text-orange-400";
    case "shipped":
      return "border-purple-800 bg-purple-950/40 text-purple-400";
    case "rejected":
      return "border-red-900 bg-red-950/40 text-red-400";
    case "completed":
      return "border-blue-900 bg-blue-950/40 text-blue-400";
    default:
      return "border-zinc-800 bg-zinc-900 text-gray-400";
  }
}

function ticketStatusColor(status: string): string {
  switch (status) {
    case "open":
      return "border-yellow-900 bg-yellow-950/40 text-yellow-400";
    case "in_progress":
      return "border-blue-900 bg-blue-950/40 text-blue-400";
    case "closed":
      return "border-green-900 bg-green-950/40 text-green-400";
    default:
      return "border-zinc-800 bg-zinc-900 text-gray-400";
  }
}

const CATEGORY_LABELS: Record<string, string> = {
  cpu: "Processors",
  gpu: "Graphics Cards",
  motherboard: "Motherboards",
  ram: "Memory (RAM)",
  storage: "Storage",
  psu: "Power Supplies",
  cooling: "Coolers & AIOs",
  thermal_paste: "Thermal Paste",
  case: "Cases & Cabinets",
};

/** Extract normalized individual model/chip key to count catalog entries per hardware series. */
function extractModelSeriesGroup(c: Component): string {
  const name = (c.name || "").trim();
  const cat = c.category;

  if (cat === "gpu") {
    const m = name.match(
      /(?:geforce\s+)?(rtx\s*\d{4}(?:\s*(?:ti|super))*|gtx\s*\d{4}(?:\s*(?:ti|super))*)|(?:radeon\s+)?(rx\s*\d{4}(?:\s*(?:xtx|xt|gre))*)|(arc\s*[ab]\d{3})/i
    );
    if (m) {
      return (m[1] || m[2] || m[3] || "").replace(/\s+/g, " ").toUpperCase().trim();
    }
    return c.brand ? `${c.brand} Other GPU` : "Other GPU";
  }

  if (cat === "cpu") {
    const m = name.match(
      /(ryzen\s*(?:threadripper|[3579])\s*\d{4}(?:x3d2|x3d|xt|x|g|f)?|core\s*ultra\s*[3579]\s*\d{3}[a-z]*|core\s*i[3579][-\s]*\d{4,5}[a-z]*)/i
    );
    if (m) {
      return m[1].replace(/\s+/g, " ").trim();
    }
    return c.socket ? `${c.brand || "CPU"} (${c.socket})` : c.brand || "Other CPU";
  }

  if (cat === "ram") {
    const capMatch = `${c.capacity || ""} ${name}`.match(/\b(\d+\s*gb)\b/i);
    const ddrMatch = `${c.speed || ""} ${name}`.match(/\b(ddr[345])\b/i);
    const cap = capMatch ? capMatch[1].replace(/\s+/g, "").toUpperCase() : "";
    const ddr = ddrMatch ? ddrMatch[1].toUpperCase() : "";
    if (cap || ddr) return [cap, ddr].filter(Boolean).join(" ");
    return c.brand || "Other RAM";
  }

  if (cat === "storage") {
    const capMatch = `${c.capacity || ""} ${name}`.match(/\b(\d+(?:\.\d+)?\s*(?:tb|gb))\b/i);
    const bus = /nvme|pcie|m\.2/i.test(`${c.speed || ""} ${name}`)
      ? "NVMe"
      : /hdd|rpm|barracuda|ironwolf/i.test(name)
      ? "HDD"
      : "SATA SSD";
    if (capMatch) return `${capMatch[1].replace(/\s+/g, "").toUpperCase()} ${bus}`;
    return bus;
  }

  if (cat === "motherboard") {
    const chipsetMatch = name.match(/\b([bzxha]\d{3,4}[a-z]?)\b/i);
    if (c.socket && chipsetMatch) return `${c.socket} · ${chipsetMatch[1].toUpperCase()}`;
    return c.socket || c.form_factor || c.brand || "Other Motherboard";
  }

  if (cat === "psu") {
    const wattMatch = `${c.wattage || ""} ${name}`.match(/\b(\d{3,4})\s*w\b/i);
    return wattMatch ? `${wattMatch[1]}W PSU` : c.efficiency || "Other PSU";
  }

  if (cat === "cooling") {
    const radMatch = name.match(/\b(420|360|280|240|120)\s*mm\b/i);
    if (radMatch) return `${radMatch[1]}mm Liquid Cooler`;
    return c.brand ? `${c.brand} Cooler` : "Air / Liquid Cooler";
  }

  if (cat === "case") {
    if (c.form_factor) {
      if (/e-atx|full tower/i.test(c.form_factor)) return "E-ATX / Full Tower";
      if (/micro/i.test(c.form_factor)) return "Micro-ATX Case";
      if (/mini-itx/i.test(c.form_factor)) return "Mini-ITX Case";
      if (/atx|mid tower/i.test(c.form_factor)) return "ATX Mid Tower";
    }
    return c.brand ? `${c.brand} Case` : "PC Case";
  }

  return c.brand || CATEGORY_LABELS[cat] || cat;
}

export default function AdminPage() {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const { showToast, confirmAction } = useFeedback();
  const [activeTab, setActiveTab] = useState<Tab>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab") as Tab | null;
      if (tab && ["orders", "warranties", "inventory", "byop", "components", "readypcs", "users", "tickets"].includes(tab)) {
        return tab;
      }
    }
    return "orders";
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersSearch, setOrdersSearch] = useState("");
  const [ordersStatusFilter, setOrdersStatusFilter] = useState("all");
  const [customMessageInputs, setCustomMessageInputs] = useState<Record<number, string>>({});
  const [savingCustomMsgId, setSavingCustomMsgId] = useState<number | null>(null);
  const [savedCustomMsgId, setSavedCustomMsgId] = useState<number | null>(null);

  // Warranties & filtering state
  const [warrantyFilter, setWarrantyFilter] = useState<
    "all" | "active" | "service_due" | "expiring_soon" | "expired" | "pending"
  >("all");
  const [warrantySearch, setWarrantySearch] = useState("");

  // BYOP submissions
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(true);
  const [byopMessageInputs, setByopMessageInputs] = useState<Record<number, string>>({});
  const [savingByopMsgId, setSavingByopMsgId] = useState<number | null>(null);

  // Components
  const [components, setComponents] = useState<Component[]>([]);
  const [totalCatalogCount, setTotalCatalogCount] = useState<number | null>(null);
  const [catalogBackgroundSyncing, setCatalogBackgroundSyncing] = useState(false);
  const [componentsLoading, setComponentsLoading] = useState(true);
  const [componentsError, setComponentsError] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({ ...EMPTY_COMPONENT_FORM });
  const [addSubmitting, setAddSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ ...EMPTY_COMPONENT_FORM });
  const [editSubmitting, setEditSubmitting] = useState(false);
  const [compSearch, setCompSearch] = useState("");
  const ADMIN_PAGE_SIZE = 40;
  const [compPage, setCompPage] = useState(1);
  const [invPage, setInvPage] = useState(1);
  const compTopRef = useRef<HTMLDivElement | null>(null);
  const invTopRef = useRef<HTMLDivElement | null>(null);
  const fetchComponentsEpochRef = useRef(0);
  const [syncingPcpp, setSyncingPcpp] = useState(false);
  const [pcppProgress, setPcppProgress] = useState<string | null>(null);

  async function handleSyncPcppCatalog() {
    setSyncingPcpp(true);
    setPcppProgress("Reading PCPartPicker manifest...");
    setComponentsError(null);

    try {
      const mRes = await fetch("/data/pcpp/manifest.json");
      if (!mRes.ok) throw new Error("Catalog manifest not found.");
      const manifest = (await mRes.json()) as {
        total: number;
        chunks: { file: string; count: number }[];
      };

      // Fetch existing names to avoid duplicates
      setPcppProgress("Indexing existing catalog names...");
      const existingNames = new Set<string>();
      for (let from = 0; from < 50000; from += 1000) {
        const { data: exChunk, error: exErr } = await supabase
          .from("components")
          .select("name")
          .range(from, from + 999);
        if (exErr) throw new Error(exErr.message);
        if (!exChunk || exChunk.length === 0) break;
        for (const r of exChunk) {
          existingNames.add(r.name.trim().toLowerCase());
        }
        if (exChunk.length < 1000) break;
      }

      let insertedCount = 0;
      for (let idx = 0; idx < manifest.chunks.length; idx++) {
        const chunkMeta = manifest.chunks[idx];
        setPcppProgress(
          `Syncing batch ${idx + 1}/${manifest.chunks.length} (${insertedCount} new added)...`
        );
        const cRes = await fetch(`/data/pcpp/${chunkMeta.file}`);
        if (!cRes.ok) continue;
        const rows = (await cRes.json()) as Array<Record<string, unknown>>;

        const toInsert = rows.filter(
          (r) => !existingNames.has(String(r.name || "").trim().toLowerCase())
        );

        for (let b = 0; b < toInsert.length; b += 250) {
          const batch: Array<Record<string, unknown>> = toInsert.slice(b, b + 250).map((item) => ({
            ...item,
            name: String(item.name || ""),
            price: Math.round(Number(item.price || 0)),
            mrp: item.mrp != null ? Math.round(Number(item.mrp)) : null,
            cost_price: item.cost_price != null ? Math.round(Number(item.cost_price)) : null,
            stock: Math.round(Number(item.stock ?? 10)),
            benchmark_score:
              item.benchmark_score != null ? Math.round(Number(item.benchmark_score)) : null,
          }));
          const { error: insErr } = await supabase.from("components").insert(batch);
          if (insErr) {
            throw new Error(
              `${insErr.message} (Ensure 20261202_pnl_mrp_case_and_pcpp_schema.sql has been run in Supabase SQL Editor)`
            );
          }
          for (const item of batch) {
            existingNames.add(String(item.name || "").trim().toLowerCase());
          }
          insertedCount += batch.length;
        }
      }

      setPcppProgress(null);
      showToast(`PCPartPicker sync complete! Added ${insertedCount} new components.`, "success");
      await fetchComponents();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to sync catalog";
      setComponentsError(msg);
      showToast("Catalog sync failed: " + msg, "error");
      setPcppProgress(null);
    } finally {
      setSyncingPcpp(false);
    }
  }

  // Inventory Management State
  const [inventoryFilter, setInventoryFilter] = useState<"all" | "low_stock" | "out_of_stock" | "in_stock">("all");
  const [inventoryCategory, setInventoryCategory] = useState<string>("all");
  const [inventorySearch, setInventorySearch] = useState<string>("");
  const [showAllModelCounts, setShowAllModelCounts] = useState<boolean>(false);
  const [stockUpdatingId, setStockUpdatingId] = useState<number | null>(null);
  const [stockSuccessMsg, setStockSuccessMsg] = useState<string | null>(null);
  const [customStockInputs, setCustomStockInputs] = useState<Record<number, string>>({});

  async function handleQuickStockUpdate(componentId: number, newStock: number) {
    try {
      setStockUpdatingId(componentId);
      const safeStock = Math.max(0, newStock);
      const { error } = await supabase
        .from("components")
        .update({ stock: safeStock })
        .eq("id", componentId);

      if (error) throw error;

      setComponents((prev) =>
        prev.map((c) => (c.id === componentId ? { ...c, stock: safeStock } : c))
      );
      setStockSuccessMsg(`Stock updated successfully (ID #${componentId} → ${safeStock} units)`);
      setTimeout(() => setStockSuccessMsg(null), 3000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      showToast("Failed to update stock: " + message, "error");
    } finally {
      setStockUpdatingId(null);
    }
  }

  async function handleSetCustomStock(componentId: number) {
    const val = customStockInputs[componentId];
    if (val === undefined || val.trim() === "") return;
    const num = parseInt(val, 10);
    if (isNaN(num)) return;
    await handleQuickStockUpdate(componentId, num);
    setCustomStockInputs((prev) => ({ ...prev, [componentId]: "" }));
  }

  // Ready PCs
  const [readyPcs, setReadyPcs] = useState<ReadyPC[]>([]);
  const [readyPcsLoading, setReadyPcsLoading] = useState(true);
  const [readyPcsError, setReadyPcsError] = useState<string | null>(null);
  const [showAddPcForm, setShowAddPcForm] = useState(false);
  const [addPcForm, setAddPcForm] = useState({ ...EMPTY_READY_PC_FORM });
  const [addPcSpecInput, setAddPcSpecInput] = useState("");
  const [addPcSubmitting, setAddPcSubmitting] = useState(false);
  const [editingPcId, setEditingPcId] = useState<number | null>(null);
  const [editPcForm, setEditPcForm] = useState({ ...EMPTY_READY_PC_FORM });
  const [editPcSpecInput, setEditPcSpecInput] = useState("");
  const [editPcSubmitting, setEditPcSubmitting] = useState(false);

  // Support Tickets
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [ticketsLoading, setTicketsLoading] = useState(true);
  const [ticketsError, setTicketsError] = useState<string | null>(null);

  // Users
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [profilesLoading, setProfilesLoading] = useState(true);
  const [profilesError, setProfilesError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdmin) return;
    fetchOrders();
    fetchSubmissions();
    fetchComponents();
    fetchReadyPcs();
    fetchTickets();
    fetchProfiles();
  }, [isAdmin]);

  async function fetchOrders() {
    setOrdersLoading(true);

    const { data: ordersData } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (!ordersData || ordersData.length === 0) {
      setOrders([]);
      setOrdersLoading(false);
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
    setOrdersLoading(false);
  }

  async function updateOrderStatus(orderId: number, newStatus: string) {
    const { error } = await supabase.from("orders").update({ status: newStatus }).eq("id", orderId);
    if (error) {
      showToast("Could not update order status: " + error.message, "error");
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  }

  async function saveCustomOrderMessage(orderId: number, currentAddress: string, message: string) {
    setSavingCustomMsgId(orderId);
    const updatedAddress = injectCustomOrderMessage(currentAddress, message);

    const { error } = await supabase
      .from("orders")
      .update({ customer_address: updatedAddress })
      .eq("id", orderId);

    setSavingCustomMsgId(null);

    if (error) {
      showToast("Couldn't save custom order message: " + error.message, "error");
      return;
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, customer_address: updatedAddress } : o))
    );
    setSavedCustomMsgId(orderId);
    setTimeout(() => setSavedCustomMsgId((prev) => (prev === orderId ? null : prev)), 2500);
  }

  async function recordServiceCompleted(orderId: number) {
    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder) return;

    const warranty = calculateWarrantyRecord(targetOrder);
    const maxServices = warranty.servicesTotal;
    const currentMeta = extractWarrantyMetadata(targetOrder.customer_address || "");
    const newCount = Math.min(maxServices, (currentMeta.servicesClaimed || 0) + 1);
    const nowIso = new Date().toISOString();

    const updatedMeta = {
      ...currentMeta,
      servicesClaimed: newCount,
      lastServiceDate: nowIso,
      notes: `${warranty.isBYOP ? "BYOP Assembly Service" : "Annual Service"} #${newCount} logged on ${new Date().toLocaleDateString("en-IN")}. Deep clean + thermal tune-up verified.`,
    };

    const newAddress = injectWarrantyMetadata(targetOrder.customer_address || "", updatedMeta);

    // 1. Update orders table in Supabase
    await supabase
      .from("orders")
      .update({ customer_address: newAddress })
      .eq("id", orderId);

    // 2. Also log an official completed service ticket in Supabase support_tickets table
    try {
      await supabase.from("support_tickets").insert({
        name: targetOrder.customer_name || "Customer",
        email: "service-record@zen-pcs.internal",
        order_id: String(orderId),
        category: "warranty",
        message: `[OFFICIAL SERVICE LOG] Annual Maintenance Session #${newCount} completed. Thermal repaste (Arctic MX-6) & cleanroom dust extraction performed. Tested under FurMark + MemTest86 loop.`,
        status: "closed",
      });
    } catch (err) {
      console.warn("Could not insert ticket log:", err);
    }

    // 3. Attempt upsert to warranties table if it exists
    try {
      await supabase.from("warranties").upsert(
        {
          order_id: orderId,
          user_id: targetOrder.user_id,
          services_claimed: newCount,
          last_service_date: nowIso,
          notes: updatedMeta.notes,
          updated_at: nowIso,
        },
        { onConflict: "order_id" }
      );
    } catch {
      // Graceful fallback if table does not exist
    }

    // 4. Update local state
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, customer_address: newAddress } : o))
    );

    showToast(`Annual Service #${newCount} logged and synchronized with Supabase.`, "success");
  }

  async function fetchSubmissions() {
    setSubmissionsLoading(true);

    const { data: submissionsData } = await supabase
      .from("custom_build_submissions")
      .select("*")
      .order("created_at", { ascending: false });

    if (!submissionsData || submissionsData.length === 0) {
      setSubmissions([]);
      setSubmissionsLoading(false);
      return;
    }

    const submissionIds = submissionsData.map((s) => s.id);
    const { data: partsData } = await supabase
      .from("custom_build_parts")
      .select("id, submission_id, category, raw_text")
      .in("submission_id", submissionIds);

    const combined: Submission[] = submissionsData.map((submission) => ({
      ...submission,
      parts: (partsData ?? []).filter((p) => p.submission_id === submission.id),
    }));

    setSubmissions(combined);
    setSubmissionsLoading(false);
  }

  async function updateSubmissionStatus(submissionId: number, newStatus: string) {
    await supabase
      .from("custom_build_submissions")
      .update({ status: newStatus })
      .eq("id", submissionId);
    setSubmissions((prev) =>
      prev.map((s) => (s.id === submissionId ? { ...s, status: newStatus } : s))
    );

    // Keep linked Order status in sync if the customer already checked out this BYOP submission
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
        setOrders((prev) =>
          prev.map((o) => (orderIds.includes(o.id) ? { ...o, status: mappedOrderStatus } : o))
        );
      }
    }
  }

  async function saveByopMessage(submissionId: number, messageText: string) {
    setSavingByopMsgId(submissionId);
    const trimmed = messageText.trim();

    // Remove existing __admin_note__ row if any, then insert if non-empty
    await supabase
      .from("custom_build_parts")
      .delete()
      .eq("submission_id", submissionId)
      .eq("category", "__admin_note__");

    if (trimmed) {
      await supabase.from("custom_build_parts").insert({
        submission_id: submissionId,
        category: "__admin_note__",
        raw_text: trimmed,
      });
    }

    await fetchSubmissions();
    setSavingByopMsgId(null);
  }

  // ----- Components -----

  async function fetchComponents() {
    const epoch = ++fetchComponentsEpochRef.current;
    setComponentsLoading(true);
    setCatalogBackgroundSyncing(false);
    setComponentsError(null);

    const { count, error: countErr } = await supabase
      .from("components")
      .select("*", { count: "exact", head: true });

    if (fetchComponentsEpochRef.current !== epoch) return;

    if (countErr) {
      setComponentsError(countErr.message);
      setComponentsLoading(false);
      return;
    }

    const total = count ?? 0;
    setTotalCatalogCount(total);
    const PAGE = 1000;
    const offsets: number[] = [];
    for (let from = 0; from < total; from += PAGE) {
      offsets.push(from);
    }
    if (offsets.length === 0) offsets.push(0);

    const mapRows = (rows: Record<string, unknown>[]) =>
      rows.map((c) => ({
        ...c,
        warranty: (c as { warranty?: string | null }).warranty || resolveComponentWarranty(c as never),
      })) as Component[];

    // Load page 0 immediately so admin UI opens fast without waiting for all 32k+ rows
    const firstRes = await supabase
      .from("components")
      .select("*")
      .order("category", { ascending: true })
      .order("name", { ascending: true })
      .range(0, PAGE - 1);

    if (fetchComponentsEpochRef.current !== epoch) return;

    if (firstRes.error) {
      setComponentsError(firstRes.error.message);
      setComponentsLoading(false);
      return;
    }

    const firstRows = mapRows((firstRes.data ?? []) as Record<string, unknown>[]);
    setComponents(firstRows);
    setComponentsLoading(false);

    const remainingOffsets = offsets.slice(1);
    if (remainingOffsets.length === 0) return;

    setCatalogBackgroundSyncing(true);
    const accumulated = [...firstRows];

    // Stream remaining chunks in concurrent batches of 6 in the background
    for (let i = 0; i < remainingOffsets.length; i += 6) {
      if (fetchComponentsEpochRef.current !== epoch) return;
      const slice = remainingOffsets.slice(i, i + 6);
      const responses = await Promise.all(
        slice.map((from) =>
          supabase
            .from("components")
            .select("*")
            .order("category", { ascending: true })
            .order("name", { ascending: true })
            .range(from, from + PAGE - 1)
        )
      );

      if (fetchComponentsEpochRef.current !== epoch) return;

      for (const res of responses) {
        if (res.error) {
          setComponentsError(res.error.message);
          setCatalogBackgroundSyncing(false);
          return;
        }
        accumulated.push(...mapRows((res.data ?? []) as Record<string, unknown>[]));
      }

      setComponents([...accumulated]);
    }

    if (fetchComponentsEpochRef.current === epoch) {
      setCatalogBackgroundSyncing(false);
    }
  }

  // Turns the empty-string form fields into the right types/nulls for
  // Supabase before inserting or updating.
  function buildComponentPayload(form: typeof EMPTY_COMPONENT_FORM) {
    return {
      name: form.name.trim(),
      category: form.category,
      price: form.price === "" ? 0 : Number(form.price),
      mrp: form.mrp === "" ? null : Number(form.mrp),
      cost_price: form.cost_price === "" ? null : Number(form.cost_price),
      stock: form.stock === "" ? 0 : Number(form.stock),
      active: form.active,
      brand: form.brand.trim() || null,
      warranty: form.warranty.trim() || null,
      socket: form.socket.trim() || null,
      chipset: form.chipset.trim() || null,
      capacity: form.capacity.trim() || null,
      speed: form.speed.trim() || null,
      wattage: form.wattage.trim() || null,
      efficiency: form.efficiency.trim() || null,
      form_factor: form.form_factor.trim() || null,
      image_url: form.image_url.trim() || null,
      benchmark_score: form.benchmark_score === "" ? null : Number(form.benchmark_score),
    };
  }

  async function handleAddComponent() {
    if (!addForm.name.trim()) {
      setComponentsError("Component name is required.");
      return;
    }

    setAddSubmitting(true);
    setComponentsError(null);

    const { error } = await supabase
      .from("components")
      .insert(buildComponentPayload(addForm));

    setAddSubmitting(false);

    if (error) {
      setComponentsError(error.message);
      return;
    }

    setAddForm({ ...EMPTY_COMPONENT_FORM });
    setShowAddForm(false);
    fetchComponents();
  }

  function startEditing(component: Component) {
    setEditingId(component.id);
    setEditForm({
      name: component.name,
      category: component.category,
      price: String(component.price ?? ""),
      mrp: component.mrp != null ? String(component.mrp) : "",
      cost_price: component.cost_price != null ? String(component.cost_price) : "",
      stock: String(component.stock ?? ""),
      active: component.active,
      brand: component.brand ?? "",
      warranty: component.warranty ?? "",
      socket: component.socket ?? "",
      chipset: component.chipset ?? "",
      capacity: component.capacity ?? "",
      speed: component.speed ?? "",
      wattage: component.wattage ?? "",
      efficiency: component.efficiency ?? "",
      form_factor: component.form_factor ?? "",
      image_url: component.image_url ?? "",
      benchmark_score: component.benchmark_score !== null ? String(component.benchmark_score) : "",
    });
  }

  async function handleSaveEdit(id: number) {
    setEditSubmitting(true);
    setComponentsError(null);

    const { error } = await supabase
      .from("components")
      .update(buildComponentPayload(editForm))
      .eq("id", id);

    setEditSubmitting(false);

    if (error) {
      setComponentsError(error.message);
      return;
    }

    setEditingId(null);
    fetchComponents();
  }

  async function handleDeleteComponent(id: number, name: string) {
    const confirmed = await confirmAction({
      title: "Delete Component",
      message: `Delete "${name}"? This can't be undone.`,
      confirmLabel: "Delete",
      dangerous: true,
    });
    if (!confirmed) return;

    const { error } = await supabase.from("components").delete().eq("id", id);

    if (error) {
      setComponentsError(error.message);
      return;
    }

    fetchComponents();
  }

  // ----- Ready PCs -----

  async function fetchReadyPcs() {
    setReadyPcsLoading(true);
    setReadyPcsError(null);

    const { data, error } = await supabase
      .from("ready_pcs")
      .select("*")
      .order("price", { ascending: true });

    if (error) {
      setReadyPcsError(error.message);
      setReadyPcsLoading(false);
      return;
    }

    setReadyPcs((data ?? []) as ReadyPC[]);
    setReadyPcsLoading(false);
  }

  function buildReadyPcPayload(form: typeof EMPTY_READY_PC_FORM) {
    return {
      name: form.name.trim(),
      price: form.price === "" ? 0 : Number(form.price),
      mrp: form.mrp === "" ? null : Number(form.mrp),
      cost_price: form.cost_price === "" ? null : Number(form.cost_price),
      badge: form.badge.trim() || null,
      image: form.image.trim() || null,
      specs: form.specs,
      active: form.active,
    };
  }

  function addSpecLine(
    target: "add" | "edit",
    setForm: typeof setAddPcForm | typeof setEditPcForm,
    value: string
  ) {
    const trimmed = value.trim();
    if (!trimmed) return;

    setForm((prev) => ({ ...prev, specs: [...prev.specs, trimmed] }));

    if (target === "add") setAddPcSpecInput("");
    else setEditPcSpecInput("");
  }

  function removeSpecLine(
    setForm: typeof setAddPcForm | typeof setEditPcForm,
    index: number
  ) {
    setForm((prev) => ({
      ...prev,
      specs: prev.specs.filter((_, i) => i !== index),
    }));
  }

  async function handleAddReadyPc() {
    if (!addPcForm.name.trim()) {
      setReadyPcsError("PC name is required.");
      return;
    }

    setAddPcSubmitting(true);
    setReadyPcsError(null);

    const { error } = await supabase
      .from("ready_pcs")
      .insert(buildReadyPcPayload(addPcForm));

    setAddPcSubmitting(false);

    if (error) {
      setReadyPcsError(error.message);
      return;
    }

    setAddPcForm({ ...EMPTY_READY_PC_FORM });
    setAddPcSpecInput("");
    setShowAddPcForm(false);
    fetchReadyPcs();
  }

  function startEditingPc(pc: ReadyPC) {
    setEditingPcId(pc.id);
    setEditPcForm({
      name: pc.name,
      price: String(pc.price ?? ""),
      mrp: pc.mrp != null ? String(pc.mrp) : "",
      cost_price: pc.cost_price != null ? String(pc.cost_price) : "",
      badge: pc.badge ?? "",
      image: pc.image ?? "",
      specs: [...pc.specs],
      active: pc.active,
    });
    setEditPcSpecInput("");
  }

  async function handleSaveEditPc(id: number) {
    setEditPcSubmitting(true);
    setReadyPcsError(null);

    const { error } = await supabase
      .from("ready_pcs")
      .update(buildReadyPcPayload(editPcForm))
      .eq("id", id);

    setEditPcSubmitting(false);

    if (error) {
      setReadyPcsError(error.message);
      return;
    }

    setEditingPcId(null);
    fetchReadyPcs();
  }

  async function handleDeleteReadyPc(id: number, name: string) {
    const confirmed = await confirmAction({
      title: "Delete Ready PC",
      message: `Delete "${name}"? This can't be undone.`,
      confirmLabel: "Delete",
      dangerous: true,
    });
    if (!confirmed) return;

    const { error } = await supabase.from("ready_pcs").delete().eq("id", id);

    if (error) {
      setReadyPcsError(error.message);
      return;
    }

    fetchReadyPcs();
  }

  async function toggleReadyPcActive(pc: ReadyPC) {
    setReadyPcsError(null);

    const { error } = await supabase
      .from("ready_pcs")
      .update({ active: !pc.active })
      .eq("id", pc.id);

    if (error) {
      setReadyPcsError(error.message);
      return;
    }

    setReadyPcs((prev) =>
      prev.map((p) => (p.id === pc.id ? { ...p, active: !p.active } : p))
    );
  }

  // ----- Support Tickets -----

  async function fetchTickets() {
    setTicketsLoading(true);
    setTicketsError(null);

    const { data, error } = await supabase
      .from("support_tickets")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setTicketsError(error.message);
      setTicketsLoading(false);
      return;
    }

    setTickets((data ?? []) as Ticket[]);
    setTicketsLoading(false);
  }

  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [ticketReplyText, setTicketReplyText] = useState("");
  const [sendingTicketReply, setSendingTicketReply] = useState(false);

  async function updateTicketStatus(ticketId: number, newStatus: string) {
    const { error } = await supabase
      .from("support_tickets")
      .update({ status: newStatus })
      .eq("id", ticketId);
    if (error) {
      showToast("Could not update ticket status: " + error.message, "error");
      return;
    }
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );
  }

  async function sendAdminTicketReply(ticket: Ticket) {
    if (!ticketReplyText.trim()) return;
    setSendingTicketReply(true);

    const updatedRaw = appendTicketMessage(
      ticket.message,
      ticket.name,
      ticket.created_at,
      {
        sender: "admin",
        author: "Zen PCs Lab Engineer",
        text: ticketReplyText.trim(),
      }
    );

    const nextStatus = ticket.status === "open" ? "in_progress" : ticket.status;

    const { error } = await supabase
      .from("support_tickets")
      .update({ message: updatedRaw, status: nextStatus })
      .eq("id", ticket.id);

    setSendingTicketReply(false);

    if (error) {
      showToast("Could not send reply: " + error.message, "error");
      return;
    }

    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticket.id ? { ...t, message: updatedRaw, status: nextStatus } : t
      )
    );
    setTicketReplyText("");
  }

  // ----- Users -----

  async function fetchProfiles() {
    setProfilesLoading(true);
    setProfilesError(null);

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) {
      setProfilesError(error.message);
      setProfilesLoading(false);
      return;
    }

    setProfiles((data ?? []) as Profile[]);
    setProfilesLoading(false);
  }

  async function toggleAdminStatus(profileId: string, currentIsAdmin: boolean) {
    setProfilesError(null);

    const { error } = await supabase
      .from("profiles")
      .update({ is_admin: !currentIsAdmin })
      .eq("id", profileId);

    if (error) {
      setProfilesError(error.message);
      return;
    }

    setProfiles((prev) =>
      prev.map((p) => (p.id === profileId ? { ...p, is_admin: !currentIsAdmin } : p))
    );
  }

  const visibleComponents =
    categoryFilter === "all"
      ? components
      : components.filter((c) => c.category === categoryFilter);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      {authLoading ? (
        <div className="flex-1 flex items-center justify-center p-16 text-zinc-400">
          <Activity className="h-6 w-6 animate-spin text-red-500 mr-3" />
          Loading Operations Command…
        </div>
      ) : !user || !isAdmin ? (
        <section className="mx-auto max-w-3xl px-8 py-24 text-center">
          <div className="rounded-3xl border border-red-900 bg-red-950/20 p-10 text-red-400 shadow-2xl">
            <ShieldAlert className="mx-auto h-12 w-12 text-red-500 mb-4" />
            <h2 className="text-xl font-bold text-white">Access Denied • Administrative Privilege Required</h2>
            <p className="mt-2 text-xs text-zinc-400 max-w-md mx-auto">
              Your Google account ({user?.email || "anonymous"}) is not authorized with superuser privileges.
            </p>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex rounded-xl bg-red-600 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-red-700"
              >
                ← Return to Storefront
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <div className="flex-1 flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
          {/* ========================================================= */}
          {/* LEFT-SIDED SIDEBAR NAVIGATION BAR */}
          {/* ========================================================= */}
          <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-800/80 bg-zinc-950/95 backdrop-blur-xl p-5 lg:p-6 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Sidebar Header Brand / Status */}
              <div>
                <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-red-500">
                  <Activity className="h-3 w-3 animate-pulse" />
                  <span>Control Plane</span>
                </div>
                <h2 className="mt-0.5 text-lg font-black text-white">
                  Zen PCs <span className="text-red-500">Ops</span>
                </h2>
                <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600/20 text-red-400 font-bold text-xs">
                    {(user?.email?.[0] || "A").toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-white">
                      {user?.email?.split("@")[0] || "Administrator"}
                    </p>
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Superuser
                    </span>
                  </div>
                </div>
              </div>

              {/* Vertical Navigator Menu */}
              <nav className="space-y-1">
                <span className="block px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Operations & Hardware
                </span>

                {[
                  { key: "orders" as Tab, label: "Orders Management", count: orders.length, icon: Package },
                  {
                    key: "warranties" as Tab,
                    label: "Warranty & Lifecycles",
                    count: orders.filter((o) => calculateWarrantyRecord(o).isActive).length,
                    icon: ShieldCheck,
                    highlight: orders.some((o) => calculateWarrantyRecord(o).annualServiceDue),
                  },
                  {
                    key: "inventory" as Tab,
                    label: "Stock",
                    count: totalCatalogCount ?? components.length,
                    icon: Boxes,
                  },
                  { key: "byop" as Tab, label: "BYOP Submissions", count: submissions.length, icon: Wrench },
                  {
                    key: "components" as Tab,
                    label: "Components Catalog",
                    count: totalCatalogCount ?? components.length,
                    icon: Cpu,
                  },
                  { key: "readypcs" as Tab, label: "Ready-To-Ship PCs", count: readyPcs.length, icon: Sparkles },
                  { key: "users" as Tab, label: "User Accounts", count: profiles.length, icon: Users },
                  {
                    key: "tickets" as Tab,
                    label: "Support & RMA Tickets",
                    count: tickets.filter((t) => t.status !== "closed").length,
                    icon: Ticket,
                  },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeTab === tab.key;

                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                        isActive
                          ? "bg-red-600 text-white font-bold shadow-md shadow-red-950/60"
                          : "text-zinc-400 hover:bg-zinc-900/80 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <TabIcon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-zinc-400"}`} />
                        <span className="truncate">{tab.label}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {tab.highlight && !isActive && (
                          <span className="h-2 w-2 rounded-full bg-orange-500 animate-ping" />
                        )}
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            isActive
                              ? "bg-black/30 text-white"
                              : "bg-zinc-900 text-zinc-500 border border-zinc-800"
                          }`}
                        >
                          {tab.count.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </button>
                  );
                })}

                <Link
                  href="/admin/pnl"
                  className="relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-zinc-300 transition hover:bg-zinc-900/80 hover:text-white"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <DollarSign className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="truncate">Profit &amp; Loss</span>
                  </div>

                  <span className="rounded-full border border-emerald-500/30 bg-emerald-950/40 px-2 py-0.5 text-[10px] font-extrabold text-emerald-400">
                    Ledger
                  </span>
                </Link>
              </nav>
            </div>

            {/* Sidebar Footer Shortcuts */}
            <div className="mt-8 pt-4 border-t border-zinc-800/80 space-y-2">
              <div className="flex items-center justify-between px-2 text-[10px] text-zinc-500">
                <span>Database</span>
                <span className="text-emerald-400 font-bold">● Connected</span>
              </div>
              <Link
                href="/"
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
              >
                <ArrowRight className="h-3 w-3 rotate-180 text-zinc-500" />
                Storefront Home
              </Link>
              <Link
                href="/admin/pnl"
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-bold text-emerald-400 transition hover:bg-emerald-950/30 hover:text-emerald-300"
              >
                <DollarSign className="h-3 w-3 text-emerald-400" />
                Profit &amp; Loss Ledger
              </Link>
              <Link
                href="/admin/byop"
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
              >
                <Wrench className="h-3 w-3 text-red-500" />
                Dedicated BYOP Console
              </Link>
              <Link
                href="/orders"
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
              >
                <Package className="h-3 w-3 text-red-500" />
                Customer Orders Portal
              </Link>
            </div>
          </aside>

          {/* ========================================================= */}
          {/* RIGHT-SIDED MAIN WORKSPACE */}
          {/* ========================================================= */}
          <section className="flex-1 min-w-0 p-6 lg:p-10 xl:p-12 overflow-y-auto">
            {/* Executive Workspace Header */}
            <div className="mb-8 flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500">
                  <Activity className="h-3.5 w-3.5 text-red-500 animate-pulse" />
                  <span>Zen PCs Operations Command</span>
                </div>
                <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                  {activeTab === "orders" && "Orders Management & Assembly"}
                  {activeTab === "warranties" && "Warranty & Lifecycle Intelligence"}
                  {activeTab === "inventory" && "Stock & Catalog Item Counts"}
                  {activeTab === "byop" && "Bring Your Own Parts (BYOP) Queue"}
                  {activeTab === "components" && "Hardware Components Inventory"}
                  {activeTab === "readypcs" && "Ready-To-Ship High-Performance Systems"}
                  {activeTab === "users" && "User Accounts & Role Permissions"}
                  {activeTab === "tickets" && "Support & Hardware RMA Desk"}
                </h1>
                <p className="mt-1 text-xs text-zinc-400">
                  Real-time database operations, status updates, and customer hardware management.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/admin/pnl"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-3.5 py-1.5 text-xs font-bold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-900/40"
                >
                  <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                  Profit &amp; Loss
                </Link>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Supabase Live
                </span>
              </div>
            </div>

            {/* Global Executive Telemetry KPI Cards */}
            {(() => {
              const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
              const warrantyRecords = orders.map((o) => calculateWarrantyRecord(o));
              const activeWarranties = warrantyRecords.filter((w) => w.isActive).length;
              const serviceDueCount = warrantyRecords.filter((w) => w.annualServiceDue).length;
              const openTicketsCount = tickets.filter((t) => t.status !== "closed").length;

              return (
                <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-4 shadow-lg">
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Gross Volume</span>
                      <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <div className="mt-2 text-lg font-black text-white sm:text-xl">
                      {formatPrice(totalRevenue)}
                    </div>
                    <span className="text-[10px] text-zinc-500">{orders.length} total builds</span>
                  </div>

                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/15 p-4 shadow-lg">
                    <div className="flex items-center justify-between text-emerald-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">3-Yr Warranties</span>
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <div className="mt-2 text-lg font-black text-white sm:text-xl">
                      {activeWarranties} Active
                    </div>
                    <span className="text-[10px] text-emerald-300/80">Active component RMA</span>
                  </div>

                  <div
                    className={`rounded-2xl border p-4 shadow-lg ${
                      serviceDueCount > 0
                        ? "border-orange-500/50 bg-orange-950/20"
                        : "border-zinc-800/80 bg-zinc-950/70"
                    }`}
                  >
                    <div className="flex items-center justify-between text-orange-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Service Due</span>
                      <AlertTriangle
                        className={`h-3.5 w-3.5 ${
                          serviceDueCount > 0 ? "animate-pulse text-orange-400" : "text-zinc-500"
                        }`}
                      />
                    </div>
                    <div className="mt-2 text-lg font-black text-white sm:text-xl">
                      {serviceDueCount} System{serviceDueCount === 1 ? "" : "s"}
                    </div>
                    <span className="text-[10px] text-orange-300/80">1-Year maintenance alert</span>
                  </div>

                  <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-4 shadow-lg">
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">BYOP Builds</span>
                      <Wrench className="h-3.5 w-3.5 text-red-400" />
                    </div>
                    <div className="mt-2 text-lg font-black text-white sm:text-xl">
                      {submissions.length} Submissions
                    </div>
                    <span className="text-[10px] text-zinc-500">Custom assembly queue</span>
                  </div>

                  <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-4 shadow-lg">
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Support / RMA</span>
                      <Ticket className="h-3.5 w-3.5 text-sky-400" />
                    </div>
                    <div className="mt-2 text-lg font-black text-white sm:text-xl">
                      {openTicketsCount} Open
                    </div>
                    <span className="text-[10px] text-zinc-500">{tickets.length} total logged</span>
                  </div>
                </div>
              );
            })()}

            {/* Orders tab */}
            {activeTab === "orders" && (
              <div className="space-y-5">
                {/* Orders Search and Status Filter */}
                <div className="flex flex-col gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-4 sm:flex-row sm:items-center sm:justify-between shadow-lg">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                    <input
                      type="text"
                      placeholder="Search orders by customer name, phone, or order ID…"
                      value={ordersSearch}
                      onChange={(e) => setOrdersSearch(e.target.value)}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Filter className="h-3.5 w-3.5 text-zinc-500" />
                    <select
                      value={ordersStatusFilter}
                      onChange={(e) => setOrdersStatusFilter(e.target.value)}
                      className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-300 focus:border-red-500 focus:outline-none"
                    >
                      <option value="all">All Statuses</option>
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {ordersLoading ? (
                  <p className="text-gray-400">Loading orders…</p>
                ) : (() => {
                  const filteredOrders = orders.filter((o) => {
                    const matchesSearch =
                      !ordersSearch.trim() ||
                      String(o.id).includes(ordersSearch.trim()) ||
                      (o.customer_name || "").toLowerCase().includes(ordersSearch.toLowerCase()) ||
                      (o.customer_phone || "").includes(ordersSearch.trim());

                    const matchesStatus =
                      ordersStatusFilter === "all" || o.status === ordersStatusFilter;

                    return matchesSearch && matchesStatus;
                  });

                  if (filteredOrders.length === 0) {
                    return (
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-center text-zinc-500">
                        No orders match the selected search or filter criteria.
                      </div>
                    );
                  }

                  return filteredOrders.map((order) => {
                    const warranty = calculateWarrantyRecord(order);
                    const fulfillmentType = detectOrderFulfillmentType(
                      order.items,
                      order.customer_address || ""
                    );
                    const allowedStatuses =
                      fulfillmentType === "custom_build"
                        ? CUSTOM_BUILD_STATUSES
                        : DIRECT_SHIP_STATUSES;
                    const isInitialPaymentStatus = !allowedStatuses.includes(order.status);
                    const currentDropdownStatus = order.status;
                    const existingCustomMsg = extractCustomOrderMessage(order.customer_address || "");
                    const draftCustomMsg =
                      customMessageInputs[order.id] !== undefined
                        ? customMessageInputs[order.id]
                        : existingCustomMsg;

                    return (
                      <div
                        key={order.id}
                        className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-6 py-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-white">Order #{order.id}</p>
                              <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-300">
                                {fulfillmentType === "custom_build"
                                  ? "Custom Build"
                                  : fulfillmentType === "ready_pc"
                                  ? "Ready PC · Direct Ship"
                                  : "Component · Direct Ship"}
                              </span>
                              {warranty.isActive && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/20 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
                                  <ShieldCheck className="h-2.5 w-2.5" />
                                  3-Yr Warranty Active
                                </span>
                              )}
                              {warranty.annualServiceDue && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-orange-500/40 bg-orange-500/20 px-2 py-0.5 text-[9px] font-bold text-orange-300 animate-pulse">
                                  <AlertTriangle className="h-2.5 w-2.5" />
                                  1-Yr Service Due
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-zinc-400">
                              {formatDate(order.created_at)} · {order.customer_name} ·{" "}
                              {order.customer_phone}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <select
                              value={currentDropdownStatus}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                              className={`rounded-full border px-4 py-1.5 text-xs font-medium ${orderStatusColor(
                                currentDropdownStatus
                              )}`}
                            >
                              {isInitialPaymentStatus && (
                                <option value={order.status} disabled className="bg-zinc-900 text-zinc-400">
                                  {order.status}
                                </option>
                              )}
                              {allowedStatuses.map((s) => (
                                <option key={s} value={s} className="bg-black text-white">
                                  {s}
                                </option>
                              ))}
                            </select>

                            {isBankTransferOrder(order.status, order.customer_address || "") && (
                              <button
                                type="button"
                                onClick={() => updateOrderStatus(order.id, allowedStatuses[0])}
                                className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-2.5 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-900/40 transition"
                                title="Confirm NEFT/RTGS/UPI receipt and advance order"
                              >
                                <Check className="h-3.5 w-3.5" />
                                Verify Bank/UPI
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                setWarrantySearch(String(order.id));
                                setActiveTab("warranties");
                              }}
                              className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-red-500 hover:text-white transition"
                              title="Inspect Warranty Lifecycle"
                            >
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                            </button>
                          </div>
                        </div>

                        <div className="px-6 py-4">
                          <p className="mb-1 text-xs uppercase tracking-widest text-zinc-500">
                            Delivery Address
                          </p>
                          <p className="mb-4 text-xs text-zinc-400 whitespace-pre-line">
                            {stripOrderMetadata(order.customer_address || "")}
                          </p>
                          {extractBankUtr(order.customer_address || "") && (
                            <p className="mb-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-950/20 px-3 py-1.5 text-xs font-mono text-emerald-300">
                              UTR / Bank Ref: {extractBankUtr(order.customer_address || "")}
                            </p>
                          )}

                          {fulfillmentType === "custom_build" && (
                            <div className="mb-4 rounded-xl border border-amber-500/25 bg-amber-950/15 p-3.5">
                              <div className="mb-2 flex items-center justify-between gap-2">
                                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                                  <MessageSquare className="h-3.5 w-3.5" />
                                  Custom Order Message (Visible to Customer)
                                </span>
                                {savedCustomMsgId === order.id && (
                                  <span className="text-[11px] font-semibold text-emerald-400">
                                    ✓ Saved
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-col gap-2 sm:flex-row">
                                <input
                                  type="text"
                                  value={draftCustomMsg}
                                  onChange={(e) =>
                                    setCustomMessageInputs((prev) => ({
                                      ...prev,
                                      [order.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="e.g. Cleanroom wiring complete — starting 48h FurMark stress test"
                                  className="flex-1 rounded-lg border border-zinc-800 bg-black px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                                />
                                <button
                                  type="button"
                                  disabled={savingCustomMsgId === order.id}
                                  onClick={() =>
                                    saveCustomOrderMessage(
                                      order.id,
                                      order.customer_address || "",
                                      draftCustomMsg
                                    )
                                  }
                                  className="shrink-0 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-amber-500 disabled:opacity-50"
                                >
                                  {savingCustomMsgId === order.id ? "Saving..." : "Save Message"}
                                </button>
                              </div>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {[
                                  "Parts allocated — cleanroom wiring in progress",
                                  "48h thermal stress test & MemTest86 running",
                                  "Benchmarked & ready for white-glove delivery",
                                ].map((preset) => (
                                  <button
                                    key={preset}
                                    type="button"
                                    onClick={() =>
                                      setCustomMessageInputs((prev) => ({
                                        ...prev,
                                        [order.id]: preset,
                                      }))
                                    }
                                    className="rounded-md border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 text-[10px] text-zinc-400 hover:border-amber-500/40 hover:text-zinc-200"
                                  >
                                    + {preset}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="space-y-2">
                            {order.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between text-xs"
                              >
                                <span className="text-zinc-300 font-medium">
                                  {item.name} × {item.quantity}
                                </span>
                                <span className="text-zinc-400 font-mono">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="mt-3 flex items-center justify-between border-t border-zinc-800 pt-3 text-sm font-bold">
                            <span className="text-zinc-400">Total Build Price</span>
                            <span className="text-red-500">{formatPrice(order.total)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            )}

            {/* Dedicated Warranties & Lifecycles Tab */}
            {activeTab === "warranties" && (
              <div className="space-y-6">
                {/* Search & Filter Controls */}
                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-5 shadow-xl space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative flex-1">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="Search by customer name, phone, order ID, or address…"
                        value={warrantySearch}
                        onChange={(e) => setWarrantySearch(e.target.value)}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
                      />
                    </div>

                    {warrantySearch && (
                      <button
                        type="button"
                        onClick={() => setWarrantySearch("")}
                        className="text-xs text-zinc-400 hover:text-white"
                      >
                        Clear Search
                      </button>
                    )}
                  </div>

                  {/* Filter Pills */}
                  {(() => {
                    const allWarrantyRecords = orders
                      .map((o) => calculateWarrantyRecord(o))
                      .filter((w) => !w.isComponentOnly);
                    const counts = {
                      all: allWarrantyRecords.length,
                      active: allWarrantyRecords.filter((w) => w.isActive).length,
                      service_due: allWarrantyRecords.filter((w) => w.annualServiceDue).length,
                      expiring_soon: allWarrantyRecords.filter(
                        (w) => w.isActive && w.daysRemaining <= 60
                      ).length,
                      expired: allWarrantyRecords.filter((w) => w.isExpired).length,
                      pending: allWarrantyRecords.filter((w) => w.isPending).length,
                    };

                    const filterOptions = [
                      { key: "all", label: "All Builds", count: counts.all },
                      { key: "active", label: "Active 3-Yr Coverage", count: counts.active },
                      {
                        key: "service_due",
                        label: "⚠️ 1-Yr Service Due",
                        count: counts.service_due,
                        alert: counts.service_due > 0,
                      },
                      { key: "expiring_soon", label: "Expiring Soon (<60d)", count: counts.expiring_soon },
                      { key: "expired", label: "3-Yr Term Concluded", count: counts.expired },
                      { key: "pending", label: "Pending Dispatch", count: counts.pending },
                    ];

                    return (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-800/60">
                        {filterOptions.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setWarrantyFilter(opt.key as typeof warrantyFilter)}
                            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                              warrantyFilter === opt.key
                                ? "bg-red-600 text-white shadow-md shadow-red-950/40"
                                : opt.alert
                                ? "border border-orange-500/40 bg-orange-950/30 text-orange-300 hover:bg-orange-950/50"
                                : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span className="rounded-full bg-black/40 px-1.5 py-0.2 text-[10px] font-bold">
                              {opt.count}
                            </span>
                          </button>
                        ))}
                      </div>
                    );
                  })()}
                </div>

                {/* Policy Banner Notice */}
                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-4 text-xs text-zinc-400 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="text-white">Zen PCs Warranty & Maintenance Protocols:</strong>
                    <p className="leading-relaxed text-[11px] text-zinc-400">
                      • <strong>Store Builds & Ready PCs:</strong> 3 Years of hardware warranty & 3 Free Annual Maintenance sessions (Arctic MX-6 repasting & cleanroom extraction).
                      <br />
                      • <strong>Bring Your Own Parts (BYOP):</strong> Strictly <strong>Includes 1-Year Comprehensive Assembly Warranty</strong> and <strong>only 1 service free</strong>.
                      <br />
                      • <strong>Logistics & Expiration:</strong> All service shipping is customer-borne. Unclaimed sessions automatically expire when the warranty concludes (3 years for store builds, 1 year for BYOP).
                    </p>
                  </div>
                </div>

                {/* Warranties List */}
                {(() => {
                  const filtered = orders
                    .map((order) => ({ order, warranty: calculateWarrantyRecord(order) }))
                    .filter(({ order, warranty }) => {
                      if (warranty.isComponentOnly) return false;
                      // Filter by status
                      if (warrantyFilter === "active" && !warranty.isActive) return false;
                      if (warrantyFilter === "service_due" && !warranty.annualServiceDue) return false;
                      if (warrantyFilter === "expiring_soon" && !(warranty.isActive && warranty.daysRemaining <= 60))
                        return false;
                      if (warrantyFilter === "expired" && !warranty.isExpired) return false;
                      if (warrantyFilter === "pending" && !warranty.isPending) return false;

                      // Filter by search text
                      if (warrantySearch.trim()) {
                        const q = warrantySearch.toLowerCase().trim();
                        const idMatch = String(order.id).includes(q);
                        const nameMatch = (order.customer_name || "").toLowerCase().includes(q);
                        const phoneMatch = (order.customer_phone || "").includes(q);
                        const addressMatch = (order.customer_address || "").toLowerCase().includes(q);
                        if (!idMatch && !nameMatch && !phoneMatch && !addressMatch) return false;
                      }

                      return true;
                    });

                  if (filtered.length === 0) {
                    return (
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-12 text-center text-zinc-500">
                        <ShieldAlert className="mx-auto h-10 w-10 text-zinc-600 mb-2" />
                        <h3 className="text-base font-bold text-white">No warranty records found</h3>
                        <p className="mt-1 text-xs text-zinc-400">
                          Try adjusting your search query or selecting a different warranty filter.
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-5">
                      {filtered.map(({ order, warranty }) => (
                        <div
                          key={order.id}
                          className={`rounded-2xl border p-6 transition shadow-xl ${
                            warranty.annualServiceDue
                              ? "border-orange-500/50 bg-gradient-to-br from-orange-950/20 via-zinc-950 to-zinc-950"
                              : warranty.isActive
                              ? "border-zinc-800 bg-zinc-950"
                              : "border-zinc-900 bg-zinc-950/60 opacity-75"
                          }`}
                        >
                          {/* Card Top Strip */}
                          <div className="flex flex-col gap-3 border-b border-zinc-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <div className="flex items-center gap-2.5">
                                <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                                  Order #{order.id}
                                </span>
                                <span className="text-zinc-600">•</span>
                                <span className="text-xs font-bold text-white">{order.customer_name}</span>
                                <span className="text-zinc-600">•</span>
                                <span className="text-xs text-zinc-400 font-mono">{order.customer_phone}</span>
                              </div>
                              <span className="text-[11px] text-zinc-500">
                                Ordered {formatDate(order.created_at)} • Total: {formatPrice(order.total)}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span
                                className={`rounded-full border px-3 py-1 text-xs font-bold ${warranty.statusBadgeColor}`}
                              >
                                {warranty.statusLabel}
                              </span>
                            </div>
                          </div>

                          {/* 1-Year Milestone Alert Banner inside card */}
                          {warranty.annualServiceDue && (
                            <div className="my-4 rounded-xl border border-orange-500/50 bg-orange-950/30 p-4">
                              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-start gap-2.5">
                                  <AlertTriangle className="h-5 w-5 text-orange-400 shrink-0 mt-0.5 animate-pulse" />
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <strong className="text-xs font-bold text-orange-300">
                                        ⚠️ 1-Year Milestone Reached — Annual Service #{warranty.servicesClaimed + 1} Due
                                      </strong>
                                      <span className="rounded-full bg-orange-500/20 px-2 py-0.5 text-[9px] font-bold text-orange-300">
                                        Runtime: {warranty.yearsElapsed} Years
                                      </span>
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-zinc-300">
                                      Customer is entitled to a free Arctic MX-6 repasting & dust extraction. Reach out to schedule intake or record service completion below.
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <a
                                    href={`tel:${order.customer_phone}`}
                                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-200 hover:text-white"
                                  >
                                    <Phone className="h-3 w-3 text-emerald-400" />
                                    Call Customer
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => recordServiceCompleted(order.id)}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-500 shadow-md shadow-orange-950/40"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    Log Service Completed
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Components list */}
                          <div className="my-4 text-xs">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block mb-1">
                              Installed Components
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {order.items.map((item) => (
                                <span
                                  key={item.id}
                                  className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-[11px] text-zinc-300"
                                >
                                  {item.name} × {item.quantity}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Warranty Duration & Milestones Grid */}
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-3 border-t border-zinc-800/80">
                            {/* Activation Start */}
                            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5">
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                                Warranty Activation Date
                              </span>
                              <div className="mt-1 flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                                <strong className="text-xs font-bold text-white">
                                  {warranty.startDateFormatted || "Pending Handover"}
                                </strong>
                              </div>
                              <span className="mt-0.5 block text-[10px] text-zinc-500">
                                Courier transit confirmed
                              </span>
                            </div>

                            {/* Expiry End */}
                            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5">
                              <div className="flex items-center justify-between">
                                <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                                  Warranty Valid Until (Ends)
                                </span>
                                {warranty.isActive && (
                                  <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.2 text-[9px] font-bold text-emerald-300">
                                    {warranty.daysRemaining}d left
                                  </span>
                                )}
                              </div>
                              <div className="mt-1 flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-emerald-400" />
                                <strong className="text-xs font-bold text-white">
                                  {warranty.endDateFormatted || `+${warranty.warrantyYears} Year${warranty.warrantyYears === 1 ? "" : "s"} from Delivery`}
                                </strong>
                              </div>
                              {/* Progress bar */}
                              {warranty.isActive && (
                                <div className="mt-1.5 h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                                  <div
                                    className="h-full bg-emerald-500 rounded-full"
                                    style={{ width: `${warranty.percentElapsed}%` }}
                                  />
                                </div>
                              )}
                              <span className="mt-0.5 block text-[10px] text-zinc-500">
                                {warranty.isExpired
                                  ? `${warranty.warrantyYears}-Year Term Concluded`
                                  : `${warranty.percentElapsed}% of ${warranty.warrantyYears}-year term completed`}
                              </span>
                            </div>

                            {/* Free Services Claimed */}
                            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5">
                              <div className="flex items-center justify-between">
                                <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                                  {warranty.isBYOP ? "Free Assembly Service" : "Free Annual Services"}
                                </span>
                                <span className="text-[10px] font-bold text-red-400">
                                  {warranty.servicesClaimed} / {warranty.servicesTotal} Claimed
                                </span>
                              </div>
                              <div className="mt-1.5 flex gap-1.5">
                                {Array.from({ length: warranty.servicesTotal }, (_, i) => i + 1).map((num) => {
                                  const isClaimed = num <= warranty.servicesClaimed;
                                  return (
                                    <span
                                      key={num}
                                      className={`flex-1 rounded py-1 text-center text-[9px] font-bold ${
                                        isClaimed
                                          ? "bg-zinc-800 text-zinc-500 line-through"
                                          : warranty.isExpired
                                          ? "bg-zinc-900 text-zinc-600 border border-zinc-800"
                                          : "bg-red-500/20 text-red-300 border border-red-500/40"
                                      }`}
                                    >
                                      {warranty.isBYOP ? `Session #${num}` : `Yr ${num}`}: {isClaimed ? "Done" : warranty.isExpired ? "Expired" : "Free"}
                                    </span>
                                  );
                                })}
                              </div>
                              <span className="mt-1 block text-[10px] text-zinc-500">
                                {warranty.isExpired && warranty.servicesRemaining > 0
                                  ? `Unclaimed services expired (${warranty.warrantyYears}-year term ended)`
                                  : warranty.isBYOP
                                  ? "Includes 1 service free (Shipping on customer)"
                                  : "Arctic MX-6 Repaste + Cleaning"}
                              </span>
                            </div>
                          </div>

                          {/* Bottom Action Strip */}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/60 pt-3 text-xs">
                            <div className="text-[11px] text-zinc-400">
                              <span className="text-zinc-500">Delivery Address: </span>
                              <span>{order.customer_address.split("\n")[0]}</span>
                              {warranty.lastServiceDate && (
                                <span className="ml-2 text-emerald-400">
                                  • Last serviced on {formatDate(warranty.lastServiceDate)}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              {warranty.servicesClaimed < warranty.servicesTotal && !warranty.isExpired && (
                                <button
                                  type="button"
                                  onClick={() => recordServiceCompleted(order.id)}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-300 transition hover:border-emerald-500 hover:text-white"
                                >
                                  <Check className="h-3 w-3 text-emerald-400" />
                                  Log Service #{warranty.servicesClaimed + 1}
                                </button>
                              )}

                              <a
                                href={`tel:${order.customer_phone}`}
                                className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-400 hover:text-white"
                              >
                                <Phone className="h-3 w-3 text-zinc-400" />
                                Phone
                              </a>

                              <Link
                                href="/support"
                                className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-400 hover:text-white"
                              >
                                <Ticket className="h-3 w-3 text-sky-400" />
                                RMA Ticket
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* BYOP Submissions tab */}
            {activeTab === "byop" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 px-5 py-3.5">
                  <p className="text-xs text-zinc-300">
                    Prefer a full-screen workspace with status filters &amp; search?
                  </p>
                  <Link
                    href="/admin/byop"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-500"
                  >
                    Open Dedicated BYOP Console <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                {submissionsLoading ? (
                  <p className="text-gray-400">Loading submissions…</p>
                ) : submissions.length === 0 ? (
                  <p className="text-gray-500">No submissions yet.</p>
                ) : (
                  submissions.map((submission) => {
                    const realParts = submission.parts.filter(
                      (p) => p.category !== "__admin_note__"
                    );
                    const existingNote =
                      submission.parts.find((p) => p.category === "__admin_note__")?.raw_text || "";
                    const draftNote =
                      byopMessageInputs[submission.id] !== undefined
                        ? byopMessageInputs[submission.id]
                        : existingNote;

                    return (
                    <div
                      key={submission.id}
                      className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-6 py-4">
                        <div>
                          <p className="font-semibold">Submission #{submission.id}</p>
                          <p className="text-xs text-gray-500">
                            {formatDate(submission.created_at)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateSubmissionStatus(submission.id, "approved - waiting for parts")
                            }
                            className="rounded-lg border border-emerald-600/40 bg-emerald-950/40 px-3 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-900/50"
                          >
                            ✓ Confirm Eligible (Wait for Parts)
                          </button>
                          <button
                            type="button"
                            onClick={() => updateSubmissionStatus(submission.id, "rejected")}
                            className="rounded-lg border border-red-600/40 bg-red-950/40 px-3 py-1.5 text-[11px] font-bold text-red-300 hover:bg-red-900/50"
                          >
                            ✕ Reject Build
                          </button>

                          <select
                            value={submission.status}
                            onChange={(e) =>
                              updateSubmissionStatus(submission.id, e.target.value)
                            }
                            className={`rounded-full border px-4 py-1.5 text-xs font-medium capitalize ${submissionStatusColor(
                              submission.status
                            )}`}
                          >
                            {!SUBMISSION_STATUSES.includes(submission.status) && (
                              <option value={submission.status} disabled className="bg-zinc-900 text-zinc-400">
                                {submission.status}
                              </option>
                            )}
                            {SUBMISSION_STATUSES.map((s) => (
                              <option key={s} value={s} className="bg-black text-white capitalize">
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="px-6 py-4">
                        <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                          Parts Listed
                        </p>
                        <div className="mb-4 space-y-1">
                          {realParts.map((part) => (
                            <p key={part.id} className="text-sm text-gray-300">
                              <span className="text-gray-500">{part.category}:</span>{" "}
                              {part.raw_text}
                            </p>
                          ))}
                        </div>

                        {/* BYOP Message Bar */}
                        <div className="mb-4 rounded-xl border border-zinc-800 bg-black/50 p-3.5">
                          <span className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                            <MessageSquare className="h-3.5 w-3.5" />
                            Message to Customer (Eligibility / Drop-off / Rejection Reason)
                          </span>
                          <div className="flex flex-col gap-2 sm:flex-row">
                            <input
                              type="text"
                              value={draftNote}
                              onChange={(e) =>
                                setByopMessageInputs((prev) => ({
                                  ...prev,
                                  [submission.id]: e.target.value,
                                }))
                              }
                              placeholder="e.g. Build eligible! Ship or drop off parts at Zen PCs Lab Sector 62 Noida"
                              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                            />
                            <button
                              type="button"
                              disabled={savingByopMsgId === submission.id}
                              onClick={() => saveByopMessage(submission.id, draftNote)}
                              className="shrink-0 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-500 disabled:opacity-50"
                            >
                              {savingByopMsgId === submission.id ? "Saving..." : "Send Message"}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1 border-t border-zinc-800 pt-3 text-sm text-gray-400">
                          <div className="flex items-center justify-between">
                            <span>Operating System</span>
                            <span>
                              {submission.wants_os ? submission.os_choice : "Not requested"}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>OS Fee</span>
                            <span>{formatPrice(submission.os_fee)}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Assembly Fee</span>
                            <span>{formatPrice(submission.assembly_fee)}</span>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3 text-xs">
                          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Includes 1-Year Comprehensive Assembly Warranty • 1 Service Free
                          </span>
                          <div>
                            <span className="font-semibold text-zinc-400 mr-2">Total Labor Fee:</span>
                            <span className="text-sm font-bold text-red-500">
                              {formatPrice(submission.total_fee)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-2.5 text-xs text-zinc-400">
                          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                            <ShieldCheck size={14} />
                            Includes 1-Year Comprehensive Assembly Warranty
                          </span>
                          <span className="text-amber-400 font-semibold">
                            {submission.status === "approved - waiting for parts"
                              ? "Customer Unlocked to Ship / Drop Off Parts"
                              : submission.status === "rejected"
                              ? "Build Rejected — Do Not Ship"
                              : "Awaiting Compatibility Confirmation"}
                          </span>
                        </div>
                      </div>
                    </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Components tab */}
            {activeTab === "components" && (
              <div ref={compTopRef}>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <select
                      value={categoryFilter}
                      onChange={(e) => {
                        setCategoryFilter(e.target.value);
                        setCompPage(1);
                      }}
                      className="rounded-lg border border-zinc-700 bg-black px-3.5 py-2 text-xs text-white"
                    >
                      <option value="all">All Categories</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={compSearch}
                      onChange={(e) => {
                        setCompSearch(e.target.value);
                        setCompPage(1);
                      }}
                      placeholder="Filter components by name/brand..."
                      className="w-56 rounded-lg border border-zinc-700 bg-black px-3 py-2 text-xs text-white placeholder-zinc-500"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={syncingPcpp}
                      onClick={handleSyncPcppCatalog}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3.5 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-900/40 disabled:opacity-50"
                    >
                      <Boxes size={14} />
                      {syncingPcpp ? "Syncing..." : "Sync PCPartPicker (32k+ Parts)"}
                    </button>

                    <button
                      type="button"
                      onClick={() => fetchComponents()}
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:border-zinc-500 hover:text-white transition"
                    >
                      <RefreshCw size={14} />
                      Refresh
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm((prev) => !prev);
                        setComponentsError(null);
                      }}
                      className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      {showAddForm ? "Cancel" : "+ Add Component"}
                    </button>
                  </div>
                </div>

                {pcppProgress && (
                  <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                    {pcppProgress}
                  </div>
                )}

                {componentsError && (
                  <p className="mb-4 text-sm text-red-500">{componentsError}</p>
                )}

                {/* Add form */}
                {showAddForm && (
                  <div className="mb-6 rounded-2xl border border-red-900/60 bg-zinc-900 p-6">
                    <h3 className="mb-4 text-lg font-bold">New Component</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                      <input
                        placeholder="Name"
                        value={addForm.name}
                        onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <select
                        value={addForm.category}
                        onChange={(e) => setAddForm({ ...addForm, category: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <input
                        placeholder="Selling Price (₹)"
                        type="number"
                        value={addForm.price}
                        onChange={(e) => setAddForm({ ...addForm, price: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="MRP (₹, optional)"
                        type="number"
                        value={addForm.mrp}
                        onChange={(e) => setAddForm({ ...addForm, mrp: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Cost Price (₹, P&L)"
                        type="number"
                        value={addForm.cost_price}
                        onChange={(e) => setAddForm({ ...addForm, cost_price: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Stock"
                        type="number"
                        value={addForm.stock}
                        onChange={(e) => setAddForm({ ...addForm, stock: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Brand"
                        value={addForm.brand}
                        onChange={(e) => setAddForm({ ...addForm, brand: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Company Warranty (e.g. 3 Years Brand Warranty)"
                        value={addForm.warranty}
                        onChange={(e) => setAddForm({ ...addForm, warranty: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Socket (CPU/Motherboard)"
                        value={addForm.socket}
                        onChange={(e) => setAddForm({ ...addForm, socket: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Chipset"
                        value={addForm.chipset}
                        onChange={(e) => setAddForm({ ...addForm, chipset: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Capacity (RAM/Storage)"
                        value={addForm.capacity}
                        onChange={(e) => setAddForm({ ...addForm, capacity: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Speed"
                        value={addForm.speed}
                        onChange={(e) => setAddForm({ ...addForm, speed: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Wattage (PSU)"
                        value={addForm.wattage}
                        onChange={(e) => setAddForm({ ...addForm, wattage: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Efficiency (PSU)"
                        value={addForm.efficiency}
                        onChange={(e) => setAddForm({ ...addForm, efficiency: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Form Factor"
                        value={addForm.form_factor}
                        onChange={(e) => setAddForm({ ...addForm, form_factor: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Benchmark Score (0-100)"
                        type="number"
                        value={addForm.benchmark_score}
                        onChange={(e) =>
                          setAddForm({ ...addForm, benchmark_score: e.target.value })
                        }
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Image URL"
                        value={addForm.image_url}
                        onChange={(e) => setAddForm({ ...addForm, image_url: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white sm:col-span-2"
                      />
                      <label className="flex items-center gap-2 text-sm text-gray-300">
                        <input
                          type="checkbox"
                          checked={addForm.active}
                          onChange={(e) => setAddForm({ ...addForm, active: e.target.checked })}
                          className="h-4 w-4 accent-red-600"
                        />
                        Active (visible to customers)
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddComponent}
                      disabled={addSubmitting}
                      className="mt-4 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                      {addSubmitting ? "Adding…" : "Add Component"}
                    </button>
                  </div>
                )}

                {/* Components list */}
                {componentsLoading ? (
                  <p className="text-gray-400">Loading all components from catalog…</p>
                ) : (() => {
                  const searched = visibleComponents.filter(
                    (c) =>
                      !compSearch.trim() ||
                      c.name.toLowerCase().includes(compSearch.toLowerCase()) ||
                      (c.brand || "").toLowerCase().includes(compSearch.toLowerCase())
                  );
                  if (searched.length === 0) {
                    return <p className="text-gray-500">No components match this filter.</p>;
                  }
                  const totalPages = Math.max(1, Math.ceil(searched.length / ADMIN_PAGE_SIZE));
                  const safePage = Math.min(compPage, totalPages);
                  const startIdx = (safePage - 1) * ADMIN_PAGE_SIZE;
                  const displayed = searched.slice(startIdx, startIdx + ADMIN_PAGE_SIZE);
                  return (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                      <p>
                        Showing{" "}
                        <strong className="text-white">
                          {(startIdx + 1).toLocaleString("en-IN")}–
                          {Math.min(startIdx + displayed.length, searched.length).toLocaleString("en-IN")}
                        </strong>{" "}
                        of <strong className="text-white">{searched.length.toLocaleString("en-IN")}</strong>{" "}
                        components
                      </p>
                      {catalogBackgroundSyncing && (
                        <span className="text-[11px] text-amber-400">
                          Loading full catalog in background ({components.length.toLocaleString("en-IN")} / {(totalCatalogCount ?? components.length).toLocaleString("en-IN")})…
                        </span>
                      )}
                    </div>
                    {displayed.map((component) => (
                      <div
                        key={component.id}
                        className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"
                      >
                        {editingId === component.id ? (
                          <div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                              <input
                                placeholder="Name"
                                value={editForm.name}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, name: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <select
                                value={editForm.category}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, category: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              >
                                {CATEGORIES.map((cat) => (
                                  <option key={cat} value={cat}>
                                    {cat}
                                  </option>
                                ))}
                              </select>
                              <input
                                placeholder="Selling Price (₹)"
                                type="number"
                                value={editForm.price}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, price: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="MRP (₹, optional)"
                                type="number"
                                value={editForm.mrp}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, mrp: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Cost Price (₹, P&L)"
                                type="number"
                                value={editForm.cost_price}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, cost_price: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Stock"
                                type="number"
                                value={editForm.stock}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, stock: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Brand"
                                value={editForm.brand}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, brand: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Company Warranty (e.g. 3 Years Brand Warranty)"
                                value={editForm.warranty}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, warranty: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Socket"
                                value={editForm.socket}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, socket: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Chipset"
                                value={editForm.chipset}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, chipset: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Capacity"
                                value={editForm.capacity}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, capacity: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Speed"
                                value={editForm.speed}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, speed: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Wattage"
                                value={editForm.wattage}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, wattage: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Efficiency"
                                value={editForm.efficiency}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, efficiency: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Form Factor"
                                value={editForm.form_factor}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, form_factor: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Benchmark Score"
                                type="number"
                                value={editForm.benchmark_score}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, benchmark_score: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Image URL"
                                value={editForm.image_url}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, image_url: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white sm:col-span-2"
                              />
                              <label className="flex items-center gap-2 text-sm text-gray-300">
                                <input
                                  type="checkbox"
                                  checked={editForm.active}
                                  onChange={(e) =>
                                    setEditForm({ ...editForm, active: e.target.checked })
                                  }
                                  className="h-4 w-4 accent-red-600"
                                />
                                Active
                              </label>
                            </div>

                            <div className="mt-4 flex gap-3">
                              <button
                                type="button"
                                onClick={() => handleSaveEdit(component.id)}
                                disabled={editSubmitting}
                                className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                              >
                                {editSubmitting ? "Saving…" : "Save"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="rounded-lg border border-zinc-700 px-5 py-2 text-sm font-semibold text-gray-300 hover:text-white"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                              <p className="font-semibold">
                                {component.name}{" "}
                                {!component.active && (
                                  <span className="ml-2 rounded-full border border-zinc-700 px-2 py-0.5 text-xs text-gray-500">
                                    inactive
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-gray-400">
                                {component.category} · {component.brand ?? "—"} · Stock:{" "}
                                {component.stock} · <span className="text-amber-400 font-medium">Warranty: {component.warranty || resolveComponentWarranty(component)}</span>
                              </p>
                            </div>

                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <span className="font-semibold text-red-500">
                                  {formatPrice(component.price)}
                                </span>
                                {component.mrp && component.mrp > component.price && (
                                  <span className="ml-2 text-xs text-zinc-500 line-through">
                                    {formatPrice(component.mrp)}
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => startEditing(component)}
                                className="text-xs uppercase tracking-widest text-gray-400 hover:text-white"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteComponent(component.id, component.name)
                                }
                                className="text-xs uppercase tracking-widest text-gray-500 hover:text-red-500"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    <PaginationBar
                      currentPage={safePage}
                      totalItems={searched.length}
                      pageSize={ADMIN_PAGE_SIZE}
                      onPageChange={(next) => {
                        setCompPage(next);
                        compTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      itemLabel="components"
                    />
                  </div>
                  );
                })()}
              </div>
            )}

            {/* Stock & Inventory Command Tab */}
            {activeTab === "inventory" && (
              <div ref={invTopRef} className="space-y-6">
                {/* Notification toast */}
                {stockSuccessMsg && (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-xs font-bold text-emerald-400 shadow-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{stockSuccessMsg}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStockSuccessMsg(null)}
                      className="text-zinc-400 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* Metrics Cards */}
                {(() => {
                  const totalItemsAdded = totalCatalogCount ?? components.length;
                  const totalUnits = components.reduce((acc, c) => acc + (c.stock || 0), 0);
                  const totalValuation = components.reduce(
                    (acc, c) => acc + (c.price || 0) * (c.stock || 0),
                    0
                  );
                  const outOfStockCount = components.filter((c) => (c.stock ?? 0) <= 0).length;

                  const categoryCounts: Record<string, number> = {};
                  for (const cat of CATEGORIES) categoryCounts[cat] = 0;
                  for (const c of components) {
                    categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
                  }

                  const modelSource =
                    inventoryCategory === "all"
                      ? components
                      : components.filter((c) => c.category === inventoryCategory);
                  const modelMap = new Map<string, number>();
                  for (const item of modelSource) {
                    const key = extractModelSeriesGroup(item);
                    modelMap.set(key, (modelMap.get(key) ?? 0) + 1);
                  }
                  const modelGroups = Array.from(modelMap.entries()).sort((a, b) => b[1] - a[1]);
                  const visibleModels = showAllModelCounts ? modelGroups : modelGroups.slice(0, 18);

                  return (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            Total Items Added
                          </span>
                          <div className="mt-1 text-2xl font-black text-white">
                            {totalItemsAdded.toLocaleString("en-IN")}
                          </div>
                          <span className="text-[11px] text-zinc-400">Unique Products in Catalog</span>
                        </div>

                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            Total Stock Units
                          </span>
                          <div className="mt-1 text-2xl font-black text-emerald-400">
                            {totalUnits.toLocaleString("en-IN")}
                          </div>
                          <span className="text-[11px] text-zinc-400">Combined Unit Quantity</span>
                        </div>

                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            Est. Inventory Valuation
                          </span>
                          <div className="mt-1 text-xl sm:text-2xl font-black text-white truncate">
                            {formatPrice(totalValuation)}
                          </div>
                          <span className="text-[11px] text-zinc-400">Retail Value in Lab</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setInventoryFilter(
                              inventoryFilter === "out_of_stock" ? "all" : "out_of_stock"
                            );
                            setInvPage(1);
                          }}
                          className={`rounded-2xl border p-4 text-left transition ${
                            inventoryFilter === "out_of_stock"
                              ? "border-red-500 bg-red-950/40 text-red-300 ring-2 ring-red-500/30"
                              : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-red-700"
                          }`}
                        >
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            Out of Stock (0)
                          </span>
                          <div className="mt-1 text-2xl font-black text-red-400">{outOfStockCount}</div>
                          <span className="text-[11px] text-zinc-400">Click to toggle filter</span>
                        </button>
                      </div>

                      {/* Items Added Breakdown by Category & Individual Model Series */}
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                              Items Added Breakdown ({totalItemsAdded.toLocaleString("en-IN")} Total Items)
                            </h3>
                            <p className="text-[11px] text-zinc-400">
                              Count of individual products added to catalog (not warehouse stock quantity). Click any category or chip below to filter.
                            </p>
                          </div>
                          {inventoryCategory !== "all" && (
                            <button
                              type="button"
                              onClick={() => {
                                setInventoryCategory("all");
                                setInventorySearch("");
                                setInvPage(1);
                              }}
                              className="text-[11px] font-semibold text-red-400 hover:text-red-300 underline"
                            >
                              Show All Categories
                            </button>
                          )}
                        </div>

                        {/* Category Item Counts */}
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                          <button
                            type="button"
                            onClick={() => {
                              setInventoryCategory("all");
                              setInvPage(1);
                            }}
                            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                              inventoryCategory === "all"
                                ? "border-red-500 bg-red-600/15 text-white font-bold"
                                : "border-zinc-800 bg-black/50 text-zinc-300 hover:border-zinc-700"
                            }`}
                          >
                            <span className="truncate">All Items</span>
                            <span className="ml-2 font-mono font-bold text-white">
                              {components.length.toLocaleString("en-IN")}
                            </span>
                          </button>
                          {CATEGORIES.map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => {
                                setInventoryCategory(cat);
                                setInvPage(1);
                              }}
                              className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                                inventoryCategory === cat
                                  ? "border-red-500 bg-red-600/15 text-white font-bold"
                                  : "border-zinc-800 bg-black/50 text-zinc-300 hover:border-zinc-700"
                              }`}
                            >
                              <span className="truncate">{CATEGORY_LABELS[cat] ?? cat}</span>
                              <span className="ml-2 font-mono font-bold text-white">
                                {(categoryCounts[cat] ?? 0).toLocaleString("en-IN")}
                              </span>
                            </button>
                          ))}
                        </div>

                        {/* Individual Series / Chip Counts */}
                        <div className="border-t border-zinc-800/80 pt-3">
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-zinc-400">
                              Individual Model / Series Counts in{" "}
                              <strong className="text-white">
                                {inventoryCategory === "all"
                                  ? "All Hardware"
                                  : CATEGORY_LABELS[inventoryCategory] ?? inventoryCategory}
                              </strong>{" "}
                              ({modelGroups.length} distinct groups)
                            </span>
                            {modelGroups.length > 18 && (
                              <button
                                type="button"
                                onClick={() => setShowAllModelCounts((prev) => !prev)}
                                className="text-[11px] font-semibold text-zinc-300 hover:text-white underline"
                              >
                                {showAllModelCounts
                                  ? "Show fewer"
                                  : `Show all ${modelGroups.length} groups`}
                              </button>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">
                            {visibleModels.map(([label, cnt]) => {
                              const activeChip =
                                inventorySearch.trim().toLowerCase() === label.toLowerCase();
                              return (
                                <button
                                  key={label}
                                  type="button"
                                  onClick={() => {
                                    setInventorySearch(activeChip ? "" : label);
                                    setInvPage(1);
                                  }}
                                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] transition ${
                                    activeChip
                                      ? "border-red-500 bg-red-600/20 text-white font-bold"
                                      : "border-zinc-800 bg-black/70 text-zinc-300 hover:border-zinc-600 hover:text-white"
                                  }`}
                                >
                                  <span>{label}</span>
                                  <span className="rounded bg-zinc-800 px-1.5 py-0.2 font-mono text-[10px] font-bold text-white">
                                    {cnt.toLocaleString("en-IN")}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Filter and Search Bar */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setInventoryFilter("all");
                        setInvPage(1);
                      }}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                        inventoryFilter === "all"
                          ? "bg-red-600 text-white shadow-md shadow-red-950/40"
                          : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                      }`}
                    >
                      All Components ({components.length.toLocaleString("en-IN")})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInventoryFilter("low_stock");
                        setInvPage(1);
                      }}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                        inventoryFilter === "low_stock"
                          ? "bg-amber-600 text-white shadow-md shadow-amber-950/40"
                          : "border border-zinc-800 bg-zinc-900 text-amber-400 hover:text-white"
                      }`}
                    >
                      Low Stock (≤ 5)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInventoryFilter("out_of_stock");
                        setInvPage(1);
                      }}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                        inventoryFilter === "out_of_stock"
                          ? "bg-red-600 text-white shadow-md shadow-red-950/40"
                          : "border border-zinc-800 bg-zinc-900 text-red-400 hover:text-white"
                      }`}
                    >
                      Out of Stock (0)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInventoryFilter("in_stock");
                        setInvPage(1);
                      }}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                        inventoryFilter === "in_stock"
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/40"
                          : "border border-zinc-800 bg-zinc-900 text-emerald-400 hover:text-white"
                      }`}
                    >
                      Healthy (&gt; 5)
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      value={inventoryCategory}
                      onChange={(e) => {
                        setInventoryCategory(e.target.value);
                        setInvPage(1);
                      }}
                      className="rounded-xl border border-zinc-700 bg-black px-3 py-1.5 text-xs text-white"
                    >
                      <option value="all">All Categories</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>

                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
                      <input
                        type="text"
                        value={inventorySearch}
                        onChange={(e) => {
                          setInventorySearch(e.target.value);
                          setInvPage(1);
                        }}
                        placeholder="Search component, brand..."
                        className="rounded-xl border border-zinc-700 bg-black py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Stock Table */}
                {(() => {
                  const filtered = components.filter((c) => {
                    // Category filter
                    if (inventoryCategory !== "all" && c.category !== inventoryCategory) {
                      return false;
                    }
                    // Status filter
                    const stock = c.stock ?? 0;
                    if (inventoryFilter === "low_stock" && (stock > 5 || stock <= 0)) return false;
                    if (inventoryFilter === "out_of_stock" && stock > 0) return false;
                    if (inventoryFilter === "in_stock" && stock <= 5) return false;

                    // Search filter
                    if (inventorySearch.trim()) {
                      const q = inventorySearch.toLowerCase();
                      const matchName = (c.name || "").toLowerCase().includes(q);
                      const matchBrand = (c.brand || "").toLowerCase().includes(q);
                      const matchCat = (c.category || "").toLowerCase().includes(q);
                      if (!matchName && !matchBrand && !matchCat) return false;
                    }
                    return true;
                  });

                  if (filtered.length === 0) {
                    return (
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-12 text-center text-zinc-400">
                        No components match the selected stock filters.
                      </div>
                    );
                  }

                  const totalInvPages = Math.max(1, Math.ceil(filtered.length / ADMIN_PAGE_SIZE));
                  const safeInvPage = Math.min(invPage, totalInvPages);
                  const invStart = (safeInvPage - 1) * ADMIN_PAGE_SIZE;
                  const invSlice = filtered.slice(invStart, invStart + ADMIN_PAGE_SIZE);

                  return (
                    <div>
                    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-zinc-800 bg-zinc-900/80 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                              <th className="py-3.5 px-4">Component & Brand</th>
                              <th className="py-3.5 px-4">Category</th>
                              <th className="py-3.5 px-4">Unit Price</th>
                              <th className="py-3.5 px-4 text-center">Current Stock</th>
                              <th className="py-3.5 px-4 text-center">Status</th>
                              <th className="py-3.5 px-4 text-right">Quick Restock Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-800/60">
                            {invSlice.map((c) => {
                              const stock = c.stock ?? 0;
                              const isUpdating = stockUpdatingId === c.id;

                              return (
                                <tr key={c.id} className="hover:bg-zinc-900/30 transition">
                                  <td className="py-3 px-4">
                                    <p className="font-bold text-white text-sm">{c.name}</p>
                                    <p className="text-[10px] text-zinc-400">
                                      Brand: <span className="font-semibold text-zinc-300">{c.brand || "Zen PCs"}</span> • ID: #{c.id}
                                    </p>
                                  </td>
                                  <td className="py-3 px-4">
                                    <span className="rounded bg-zinc-900 border border-zinc-800 px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-300">
                                      {c.category}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4 font-mono font-bold text-white">
                                    {formatPrice(c.price)}
                                  </td>
                                  <td className="py-3 px-4 text-center">
                                    <div className="inline-flex items-center gap-1.5 font-mono text-sm font-black text-white">
                                      {stock}
                                      <span className="text-[10px] font-normal text-zinc-500">units</span>
                                    </div>
                                  </td>
                                  <td className="py-3 px-4 text-center">
                                    {stock > 5 ? (
                                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                        Healthy
                                      </span>
                                    ) : stock > 0 ? (
                                      <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-bold text-zinc-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
                                        Low Stock
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-[10px] font-bold text-red-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                                        Out of Stock
                                      </span>
                                    )}
                                  </td>
                                  <td className="py-3 px-4 text-right">
                                    <div className="flex items-center justify-end gap-1.5">
                                      <button
                                        type="button"
                                        disabled={isUpdating}
                                        onClick={() => handleQuickStockUpdate(c.id, stock + 5)}
                                        className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-zinc-300 hover:border-emerald-500 hover:bg-emerald-950/30 hover:text-emerald-400 transition disabled:opacity-40"
                                        title="Add 5 units"
                                      >
                                        +5
                                      </button>
                                      <button
                                        type="button"
                                        disabled={isUpdating}
                                        onClick={() => handleQuickStockUpdate(c.id, stock + 10)}
                                        className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-zinc-300 hover:border-emerald-500 hover:bg-emerald-950/30 hover:text-emerald-400 transition disabled:opacity-40"
                                        title="Add 10 units"
                                      >
                                        +10
                                      </button>
                                      <button
                                        type="button"
                                        disabled={isUpdating}
                                        onClick={() => handleQuickStockUpdate(c.id, stock + 25)}
                                        className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-bold text-zinc-300 hover:border-emerald-500 hover:bg-emerald-950/30 hover:text-emerald-400 transition disabled:opacity-40"
                                        title="Add 25 units"
                                      >
                                        +25
                                      </button>

                                      {/* Custom set */}
                                      <div className="flex items-center gap-1 pl-1.5 border-l border-zinc-800">
                                        <input
                                          type="number"
                                          placeholder="Set"
                                          value={customStockInputs[c.id] ?? ""}
                                          onChange={(e) =>
                                            setCustomStockInputs((prev) => ({
                                              ...prev,
                                              [c.id]: e.target.value,
                                            }))
                                          }
                                          className="w-14 rounded-lg border border-zinc-700 bg-black px-1.5 py-1 text-center text-xs text-white placeholder:text-zinc-600 focus:border-red-500 focus:outline-none"
                                        />
                                        <button
                                          type="button"
                                          disabled={isUpdating}
                                          onClick={() => handleSetCustomStock(c.id)}
                                          className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-red-500 transition disabled:opacity-40"
                                        >
                                          Set
                                        </button>
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <PaginationBar
                      currentPage={safeInvPage}
                      totalItems={filtered.length}
                      pageSize={ADMIN_PAGE_SIZE}
                      onPageChange={(next) => {
                        setInvPage(next);
                        invTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      itemLabel="inventory items"
                    />
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Ready PCs tab */}
            {activeTab === "readypcs" && (
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-zinc-400">
                    Showing <strong className="text-white">{readyPcs.length}</strong> Ready PCs synced with Supabase.
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => fetchReadyPcs()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Sync Catalog
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddPcForm((prev) => !prev);
                        setReadyPcsError(null);
                      }}
                      className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      {showAddPcForm ? "Cancel" : "+ Add Ready PC"}
                    </button>
                  </div>
                </div>

                {readyPcsError && (
                  <p className="mb-4 text-sm text-red-500">{readyPcsError}</p>
                )}

                {/* Add form */}
                {showAddPcForm && (
                  <div className="mb-6 rounded-2xl border border-red-900/60 bg-zinc-900 p-6">
                    <h3 className="mb-4 text-lg font-bold">New Ready PC</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                      <input
                        placeholder="Name (e.g. Zen Starter)"
                        value={addPcForm.name}
                        onChange={(e) => setAddPcForm({ ...addPcForm, name: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Selling Price (₹)"
                        type="number"
                        value={addPcForm.price}
                        onChange={(e) => setAddPcForm({ ...addPcForm, price: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="MRP (₹, optional)"
                        type="number"
                        value={addPcForm.mrp}
                        onChange={(e) => setAddPcForm({ ...addPcForm, mrp: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Cost Price (₹, P&L)"
                        type="number"
                        value={addPcForm.cost_price}
                        onChange={(e) => setAddPcForm({ ...addPcForm, cost_price: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Badge (e.g. Best Value)"
                        value={addPcForm.badge}
                        onChange={(e) => setAddPcForm({ ...addPcForm, badge: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                      />
                      <input
                        placeholder="Image path (e.g. /images/pcs/zen-starter.png)"
                        value={addPcForm.image}
                        onChange={(e) => setAddPcForm({ ...addPcForm, image: e.target.value })}
                        className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white sm:col-span-2"
                      />
                      <label className="flex items-center gap-2 text-sm text-gray-300">
                        <input
                          type="checkbox"
                          checked={addPcForm.active}
                          onChange={(e) =>
                            setAddPcForm({ ...addPcForm, active: e.target.checked })
                          }
                          className="h-4 w-4 accent-red-600"
                        />
                        Active (visible to customers)
                      </label>
                    </div>

                    {/* Specs list builder */}
                    <div className="mt-5">
                      <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                        Specs (CPU, GPU, Motherboard, RAM, Storage, PSU, Cooling, Case)
                      </p>

                      {/* Quick 1-click slot prefix helpers */}
                      <div className="mb-3 flex flex-wrap gap-1.5">
                        {["CPU", "GPU", "Motherboard", "RAM", "Storage", "PSU", "Cooling", "Case"].map(
                          (slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setAddPcSpecInput(`${slot}: `)}
                              className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] font-semibold text-zinc-400 hover:border-red-500 hover:text-white"
                            >
                              + {slot}
                            </button>
                          )
                        )}
                      </div>

                      {addPcForm.specs.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-2">
                          {addPcForm.specs.map((spec, i) => (
                            <span
                              key={`${spec}-${i}`}
                              className="flex items-center gap-2 rounded-full border border-zinc-700 bg-black px-3 py-1.5 text-xs text-gray-300"
                            >
                              {spec}
                              <button
                                type="button"
                                onClick={() => removeSpecLine(setAddPcForm, i)}
                                className="text-gray-500 hover:text-red-500"
                                aria-label={`Remove ${spec}`}
                              >
                                ✕
                              </button>
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex gap-3">
                        <input
                          placeholder="e.g. Ryzen 5 7600"
                          value={addPcSpecInput}
                          onChange={(e) => setAddPcSpecInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addSpecLine("add", setAddPcForm, addPcSpecInput);
                            }
                          }}
                          className="flex-1 rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                        />
                        <button
                          type="button"
                          onClick={() => addSpecLine("add", setAddPcForm, addPcSpecInput)}
                          className="shrink-0 rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white"
                        >
                          + Add Spec
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddReadyPc}
                      disabled={addPcSubmitting}
                      className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                      {addPcSubmitting ? "Adding…" : "Add Ready PC"}
                    </button>
                  </div>
                )}

                {/* Ready PCs list */}
                {readyPcsLoading ? (
                  <p className="text-gray-400">Loading ready PCs…</p>
                ) : readyPcs.length === 0 ? (
                  <p className="text-gray-500">No ready PCs yet.</p>
                ) : (
                  <div className="space-y-3">
                    {readyPcs.map((pc) => (
                      <div
                        key={pc.id}
                        className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"
                      >
                        {editingPcId === pc.id ? (
                          <div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                              <input
                                placeholder="Name"
                                value={editPcForm.name}
                                onChange={(e) =>
                                  setEditPcForm({ ...editPcForm, name: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Selling Price (₹)"
                                type="number"
                                value={editPcForm.price}
                                onChange={(e) =>
                                  setEditPcForm({ ...editPcForm, price: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="MRP (₹, optional)"
                                type="number"
                                value={editPcForm.mrp}
                                onChange={(e) =>
                                  setEditPcForm({ ...editPcForm, mrp: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Cost Price (₹, P&L)"
                                type="number"
                                value={editPcForm.cost_price}
                                onChange={(e) =>
                                  setEditPcForm({ ...editPcForm, cost_price: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Badge"
                                value={editPcForm.badge}
                                onChange={(e) =>
                                  setEditPcForm({ ...editPcForm, badge: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                              />
                              <input
                                placeholder="Image path"
                                value={editPcForm.image}
                                onChange={(e) =>
                                  setEditPcForm({ ...editPcForm, image: e.target.value })
                                }
                                className="rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white sm:col-span-2"
                              />
                              <label className="flex items-center gap-2 text-sm text-gray-300">
                                <input
                                  type="checkbox"
                                  checked={editPcForm.active}
                                  onChange={(e) =>
                                    setEditPcForm({ ...editPcForm, active: e.target.checked })
                                  }
                                  className="h-4 w-4 accent-red-600"
                                />
                                Active
                              </label>
                            </div>

                            <div className="mt-5">
                              <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                                Specs (CPU, GPU, Motherboard, RAM, Storage, PSU, Cooling, Case)
                              </p>

                              {/* Quick 1-click slot prefix helpers */}
                              <div className="mb-3 flex flex-wrap gap-1.5">
                                {["CPU", "GPU", "Motherboard", "RAM", "Storage", "PSU", "Cooling", "Case"].map(
                                  (slot) => (
                                    <button
                                      key={slot}
                                      type="button"
                                      onClick={() => setEditPcSpecInput(`${slot}: `)}
                                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] font-semibold text-zinc-400 hover:border-red-500 hover:text-white"
                                    >
                                      + {slot}
                                    </button>
                                  )
                                )}
                              </div>

                              {editPcForm.specs.length > 0 && (
                                <div className="mb-3 flex flex-wrap gap-2">
                                  {editPcForm.specs.map((spec, i) => (
                                    <span
                                      key={`${spec}-${i}`}
                                      className="flex items-center gap-2 rounded-full border border-zinc-700 bg-black px-3 py-1.5 text-xs text-gray-300"
                                    >
                                      {spec}
                                      <button
                                        type="button"
                                        onClick={() => removeSpecLine(setEditPcForm, i)}
                                        className="text-gray-500 hover:text-red-500"
                                        aria-label={`Remove ${spec}`}
                                      >
                                        ✕
                                      </button>
                                    </span>
                                  ))}
                                </div>
                              )}

                              <div className="flex gap-3">
                                <input
                                  placeholder="e.g. RTX 4070 Super"
                                  value={editPcSpecInput}
                                  onChange={(e) => setEditPcSpecInput(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      e.preventDefault();
                                      addSpecLine("edit", setEditPcForm, editPcSpecInput);
                                    }
                                  }}
                                  className="flex-1 rounded-lg border border-zinc-700 bg-black px-3 py-2 text-sm text-white"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    addSpecLine("edit", setEditPcForm, editPcSpecInput)
                                  }
                                  className="shrink-0 rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white"
                                >
                                  + Add Spec
                                </button>
                              </div>
                            </div>

                            <div className="mt-5 flex gap-3">
                              <button
                                type="button"
                                onClick={() => handleSaveEditPc(pc.id)}
                                disabled={editPcSubmitting}
                                className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                              >
                                {editPcSubmitting ? "Saving…" : "Save"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingPcId(null)}
                                className="rounded-lg border border-zinc-700 px-5 py-2 text-sm font-semibold text-gray-300 hover:text-white"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                              <p className="font-semibold">
                                {pc.name}{" "}
                                {pc.badge && (
                                  <span className="ml-2 rounded-full border border-red-800 bg-red-950/40 px-2 py-0.5 text-xs text-red-400">
                                    {pc.badge}
                                  </span>
                                )}
                                {!pc.active && (
                                  <span className="ml-2 rounded-full border border-zinc-700 px-2 py-0.5 text-xs text-gray-500">
                                    inactive
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-gray-500">
                                {pc.specs.join(" · ") || "No specs added yet"}
                              </p>
                            </div>

                            <div className="flex items-center gap-4">
                              <span className="font-semibold text-red-500">
                                {formatPrice(pc.price)}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleReadyPcActive(pc)}
                                className="text-xs uppercase tracking-widest text-gray-400 hover:text-white"
                              >
                                {pc.active ? "Deactivate" : "Activate"}
                              </button>
                              <button
                                type="button"
                                onClick={() => startEditingPc(pc)}
                                className="text-xs uppercase tracking-widest text-gray-400 hover:text-white"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteReadyPc(pc.id, pc.name)}
                                className="text-xs uppercase tracking-widest text-gray-500 hover:text-red-500"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "users" && (
              <div className="space-y-3">
                {profilesLoading ? (
                  <p className="text-gray-400">Loading users…</p>
                ) : profilesError ? (
                  <p className="text-sm text-red-500">
                    Couldn&apos;t load users: {profilesError}
                  </p>
                ) : profiles.length === 0 ? (
                  <p className="text-gray-500">No users yet.</p>
                ) : (
                  profiles.map((profile) => (
                    <div
                      key={profile.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-4">
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800">
                            {profile.avatar_url ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={profile.avatar_url}
                                alt={profile.full_name ?? "User"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-gray-500">
                                {(profile.full_name ?? profile.email ?? "?")[0]?.toUpperCase()}
                              </div>
                            )}
                          </div>

                          <div>
                            <p className="font-semibold">
                              {profile.full_name || "No name set"}
                              {profile.is_head_admin ? (
                                <span className="ml-2 rounded-full border border-red-800 bg-red-950/40 px-2 py-0.5 text-xs text-red-400">
                                  Head Admin
                                </span>
                              ) : profile.is_admin ? (
                                <span className="ml-2 rounded-full border border-blue-800 bg-blue-950/40 px-2 py-0.5 text-xs text-blue-400">
                                  Admin
                                </span>
                              ) : null}
                            </p>
                            <p className="text-xs text-gray-500">{profile.email}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="text-xs text-gray-600">
                          Last updated:{" "}
                          {profile.updated_at ? formatDate(profile.updated_at) : "—"}
                        </p>

                        {!profile.is_head_admin && (
                          <button
                            type="button"
                            onClick={() => toggleAdminStatus(profile.id, profile.is_admin)}
                            className={`rounded-lg border px-4 py-2 text-xs font-semibold ${
                              profile.is_admin
                                ? "border-zinc-700 text-gray-400 hover:border-red-500 hover:text-red-500"
                                : "border-red-600 bg-red-600 text-white hover:bg-red-700"
                            }`}
                          >
                            {profile.is_admin ? "Remove Admin" : "Make Admin"}
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
            {activeTab === "tickets" && (
              <div>
                {ticketsLoading ? (
                  <p className="text-gray-400">Loading tickets…</p>
                ) : ticketsError ? (
                  <p className="text-sm text-red-500">
                    Couldn&apos;t load tickets: {ticketsError}
                  </p>
                ) : tickets.length === 0 ? (
                  <p className="text-gray-500">No tickets yet.</p>
                ) : (() => {
                  const activeTicket =
                    tickets.find((t) => t.id === selectedTicketId) ?? tickets[0];
                  const thread = parseTicketThread(
                    activeTicket.message,
                    activeTicket.name,
                    activeTicket.created_at
                  );

                  return (
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                      {/* Left Sidebar: All Raised Tickets */}
                      <div className="space-y-2 lg:col-span-4 max-h-[580px] overflow-y-auto pr-1">
                        {tickets.map((t) => {
                          const isSelected = activeTicket.id === t.id;
                          const preview = getLatestMessagePreview(
                            t.message,
                            t.name,
                            t.created_at
                          );
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setSelectedTicketId(t.id)}
                              className={`w-full rounded-2xl border p-4 text-left transition ${
                                isSelected
                                  ? "border-red-600 bg-red-600/10"
                                  : "border-zinc-800 bg-zinc-950 hover:border-zinc-700"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-white">
                                  Ticket #{t.id} · {t.name}
                                </span>
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${ticketStatusColor(
                                    t.status
                                  )}`}
                                >
                                  {t.status.replace("_", " ")}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[11px] text-zinc-500 truncate">
                                {t.email}
                              </p>
                              <p className="mt-1.5 text-xs text-zinc-300 truncate">
                                {preview}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {/* Right Pane: Full Support Chat & Admin Reply Box */}
                      <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950 lg:col-span-8 h-[580px] overflow-hidden">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/50 px-5 py-4">
                          <div>
                            <p className="text-sm font-bold text-white">
                              Ticket #{activeTicket.id} — {activeTicket.name}
                            </p>
                            <p className="text-[11px] text-zinc-400">
                              {activeTicket.email} • {TICKET_CATEGORY_LABELS[activeTicket.category] ?? activeTicket.category}
                              {activeTicket.order_id ? ` • Order #${activeTicket.order_id}` : ""}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            {activeTicket.attachment_url && (
                              <a
                                href={activeTicket.attachment_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-red-500 hover:text-white"
                              >
                                Attachment
                              </a>
                            )}
                            <select
                              value={activeTicket.status}
                              onChange={(e) =>
                                updateTicketStatus(activeTicket.id, e.target.value)
                              }
                              className={`rounded-full border px-3.5 py-1 text-xs font-medium capitalize ${ticketStatusColor(
                                activeTicket.status
                              )}`}
                            >
                              {TICKET_STATUSES.map((s) => (
                                <option
                                  key={s}
                                  value={s}
                                  className="bg-black text-white capitalize"
                                >
                                  {s.replace("_", " ")}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Chat History */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-4">
                          {thread.map((msg, idx) => {
                            const isAdminMsg = msg.sender === "admin";
                            return (
                              <div
                                key={idx}
                                className={`flex flex-col ${
                                  isAdminMsg ? "items-end" : "items-start"
                                }`}
                              >
                                <div className="mb-1 flex items-center gap-1.5 text-[10px] text-zinc-500">
                                  <span
                                    className={
                                      isAdminMsg
                                        ? "font-bold text-red-400"
                                        : "font-semibold text-zinc-300"
                                    }
                                  >
                                    {isAdminMsg ? msg.author || "Admin" : activeTicket.name}
                                  </span>
                                  <span>•</span>
                                  <span>
                                    {new Date(msg.timestamp).toLocaleTimeString("en-IN", {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </span>
                                </div>
                                <div
                                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                                    isAdminMsg
                                      ? "bg-red-600 text-white rounded-tr-sm"
                                      : "border border-zinc-800 bg-zinc-900 text-zinc-200 rounded-tl-sm"
                                  }`}
                                >
                                  {msg.text}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Admin Reply Message Bar */}
                        <div className="border-t border-zinc-800 bg-zinc-900/40 p-4">
                          <div className="flex gap-2.5">
                            <input
                              type="text"
                              value={ticketReplyText}
                              onChange={(e) => setTicketReplyText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                  e.preventDefault();
                                  sendAdminTicketReply(activeTicket);
                                }
                              }}
                              placeholder={`Reply to ${activeTicket.name}...`}
                              className="flex-1 rounded-xl border border-zinc-800 bg-black px-4 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                            />
                            <button
                              type="button"
                              disabled={sendingTicketReply || !ticketReplyText.trim()}
                              onClick={() => sendAdminTicketReply(activeTicket)}
                              className="rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
                            >
                              {sendingTicketReply ? "Sending..." : "Send Reply"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}