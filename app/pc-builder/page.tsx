// app/pc-builder/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import { addOrIncrementCartItem } from "@/lib/cart";
import SignInPromptModal from "@/components/ui/SignInPromptModal";
import PriceTag from "@/components/ui/PriceTag";
import { resolveComponentWarranty } from "@/lib/component-warranty";
import {
  Cpu,
  Tv,
  Layers,
  HardDrive,
  Zap,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  ShoppingCart,
  Sliders,
  Search,
  X,
} from "lucide-react";

const supabase = createClient();

/* -------------------------------------------------------------------------- */
/*  Types                                                                    */
/* -------------------------------------------------------------------------- */

type CategoryKey =
  | "cpu"
  | "motherboard"
  | "ram"
  | "gpu"
  | "storage"
  | "psu"
  | "cooling"
  | "thermal_paste"
  | "case";

interface ComponentRow {
  id: number;
  name: string;
  category: CategoryKey;
  price: number;
  mrp?: number | null;
  stock: number;
  active: boolean;
  created_at?: string;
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
  benchmark_score?: number | null;
}

type Build = Partial<Record<CategoryKey, ComponentRow>>;

interface CategoryConfig {
  key: CategoryKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface CompatibilityIssue {
  severity: "error" | "warning";
  categories: CategoryKey[];
  message: string;
}

/* -------------------------------------------------------------------------- */
/*  Config & Helpers                                                         */
/* -------------------------------------------------------------------------- */

const CATEGORIES: CategoryConfig[] = [
  { key: "cpu", label: "Processor", icon: Cpu },
  { key: "motherboard", label: "Motherboard", icon: Layers },
  { key: "ram", label: "Memory (RAM)", icon: Sliders },
  { key: "gpu", label: "Graphics Card", icon: Tv },
  { key: "storage", label: "Primary Storage", icon: HardDrive },
  { key: "psu", label: "Power Supply", icon: Zap },
  { key: "cooling", label: "Thermal Cooling", icon: Sparkles },
  { key: "thermal_paste", label: "Thermal Paste (TIM)", icon: ShieldCheck },
  { key: "case", label: "Chassis / Case", icon: Layers },
];

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function calculateTotal(build: Build): number {
  return Object.values(build).reduce((sum, item) => sum + (item?.price ?? 0), 0);
}

function isBuildComplete(build: Build): boolean {
  return CATEGORIES.every((c) => build[c.key]);
}

function estimateSystemWattage(build: Build): {
  total: number;
  cpuWatts: number;
  gpuWatts: number;
  otherWatts: number;
} {
  const gpuWattsMap: Record<string, number> = {
    "RTX 4060": 115,
    "RTX 4070 Super": 220,
    "RTX 5080": 360,
    "RTX 5090": 575,
  };
  const cpuWattsMap: Record<string, number> = {
    "Ryzen 5 7600": 65,
    "Ryzen 7 7800X3D": 120,
    "Ryzen 9 9950X3D2": 200,
    "Ryzen 9 9950X3D": 170,
  };

  const gpuName = build.gpu?.name || "";
  let gpuWatts = 0;
  if (build.gpu?.wattage) {
    const parsed = parseInt(build.gpu.wattage.replace(/[^0-9]/g, ""), 10);
    if (!isNaN(parsed) && parsed > 0) gpuWatts = parsed;
  }
  if (gpuWatts === 0) {
    for (const [key, val] of Object.entries(gpuWattsMap)) {
      if (gpuName.toLowerCase().includes(key.toLowerCase())) {
        gpuWatts = val;
        break;
      }
    }
  }
  if (build.gpu && gpuWatts === 0) gpuWatts = 250;

  const cpuName = build.cpu?.name || "";
  let cpuWatts = 0;
  if (build.cpu?.wattage) {
    const parsed = parseInt(build.cpu.wattage.replace(/[^0-9]/g, ""), 10);
    if (!isNaN(parsed) && parsed > 0) cpuWatts = parsed;
  }
  if (cpuWatts === 0) {
    for (const [key, val] of Object.entries(cpuWattsMap)) {
      if (cpuName.toLowerCase().includes(key.toLowerCase())) {
        cpuWatts = val;
        break;
      }
    }
  }
  if (build.cpu && cpuWatts === 0) cpuWatts = 105;

  const otherWatts = build.motherboard || build.ram || build.storage ? 75 : 0;
  const total = gpuWatts + cpuWatts + otherWatts;

  return { total, cpuWatts, gpuWatts, otherWatts };
}

function extractPsuCapacity(psuName?: string): number {
  if (!psuName) return 0;
  const match = psuName.match(/(\d{3,4})\s*[wW]/);
  if (match) return parseInt(match[1], 10);
  if (psuName.includes("1200")) return 1200;
  if (psuName.includes("1000")) return 1000;
  if (psuName.includes("850")) return 850;
  if (psuName.includes("750")) return 750;
  if (psuName.includes("650")) return 650;
  return 750;
}

function resolveSocket(item?: ComponentRow): string | null {
  if (!item) return null;
  if (item.socket && item.socket.trim()) {
    return item.socket.toUpperCase().trim();
  }
  const name = item.name.toLowerCase();
  if (
    name.includes("am5") ||
    name.includes("7600") ||
    name.includes("7700") ||
    name.includes("7800") ||
    name.includes("7900") ||
    name.includes("7950") ||
    name.includes("9600") ||
    name.includes("9700") ||
    name.includes("9800") ||
    name.includes("9900") ||
    name.includes("9950") ||
    name.includes("b650") ||
    name.includes("x670") ||
    name.includes("x870")
  ) {
    return "AM5";
  }
  if (
    name.includes("am4") ||
    name.includes("5600") ||
    name.includes("5700") ||
    name.includes("5800") ||
    name.includes("5900") ||
    name.includes("5950") ||
    name.includes("3600") ||
    name.includes("b550") ||
    name.includes("b450") ||
    name.includes("x570")
  ) {
    return "AM4";
  }
  if (
    name.includes("lga1851") ||
    name.includes("245k") ||
    name.includes("265k") ||
    name.includes("285k") ||
    name.includes("z890") ||
    name.includes("b860")
  ) {
    return "LGA1851";
  }
  if (
    name.includes("lga1700") ||
    name.includes("14600") ||
    name.includes("14700") ||
    name.includes("14900") ||
    name.includes("13600") ||
    name.includes("13700") ||
    name.includes("13900") ||
    name.includes("13400") ||
    name.includes("12400") ||
    name.includes("12100") ||
    name.includes("h610") ||
    name.includes("b760") ||
    name.includes("z790") ||
    name.includes("b660") ||
    name.includes("z690")
  ) {
    return "LGA1700";
  }
  return null;
}

function resolveRamGeneration(item?: ComponentRow): "DDR4" | "DDR5" | null {
  if (!item) return null;
  const combined = (item.name + " " + (item.speed || "") + " " + (item.capacity || "")).toLowerCase();
  if (combined.includes("ddr4")) return "DDR4";
  if (combined.includes("ddr5")) return "DDR5";
  return null;
}

type FormFactorTier = 1 | 2 | 3 | 4; // 1=Mini-ITX, 2=Micro-ATX, 3=ATX, 4=E-ATX

function resolveMotherboardFormFactor(item: ComponentRow): { tier: FormFactorTier; label: string } {
  const combined = `${item.form_factor || ""} ${item.name}`.toLowerCase();
  if (
    combined.includes("e-atx") ||
    combined.includes("eatx") ||
    combined.includes("xl-atx") ||
    combined.includes("xl atx") ||
    combined.includes("ssi eeb") ||
    combined.includes("godlike")
  ) {
    return { tier: 4, label: "E-ATX" };
  }
  if (
    combined.includes("mini-itx") ||
    combined.includes("mini itx") ||
    combined.includes("thin mini itx") ||
    /\b[bxhz]\d{3}i\b/.test(combined)
  ) {
    return { tier: 1, label: "Mini-ITX" };
  }
  if (
    combined.includes("micro-atx") ||
    combined.includes("micro atx") ||
    combined.includes("matx") ||
    /\b[abxhz]\d{3}m\b|\b[abxhz]\d{3}m-/.test(combined)
  ) {
    return { tier: 2, label: "Micro-ATX" };
  }
  return { tier: 3, label: "ATX" };
}

function resolveCaseFormFactor(item: ComponentRow): {
  maxTier: FormFactorTier;
  primaryTier: FormFactorTier;
  label: string;
} {
  const combined = `${item.form_factor || ""} ${item.name}`.toLowerCase();
  if (
    combined.includes("supports e-atx") ||
    combined.includes("e-atx") ||
    combined.includes("eatx") ||
    combined.includes("full tower") ||
    combined.includes("super tower") ||
    combined.includes("o11") ||
    combined.includes("h7 flow") ||
    combined.includes("h9 flow") ||
    combined.includes("5000d") ||
    combined.includes("5000t") ||
    combined.includes("y70") ||
    combined.includes("king 95") ||
    combined.includes("lancool 216")
  ) {
    return { maxTier: 4, primaryTier: 4, label: "E-ATX / Full Tower" };
  }
  if (
    (combined.includes("mini-itx") || combined.includes("mini itx")) &&
    !combined.includes("micro") &&
    !combined.includes("supports atx")
  ) {
    return { maxTier: 1, primaryTier: 1, label: "Mini-ITX Chassis" };
  }
  if (
    (combined.includes("micro-atx") ||
      combined.includes("micro atx") ||
      combined.includes("microatx") ||
      combined.includes("half tower") ||
      combined.includes("half-tower") ||
      combined.includes("htpc")) &&
    !combined.includes("supports atx") &&
    !combined.includes("atx mid")
  ) {
    return { maxTier: 2, primaryTier: 2, label: "Micro-ATX / Half-Tower" };
  }
  return { maxTier: 3, primaryTier: 3, label: "ATX Mid Tower" };
}

function getCompatibilityIssues(build: Build): CompatibilityIssue[] {
  const issues: CompatibilityIssue[] = [];

  // 1. Physical Socket Architecture Match (CPU vs Motherboard)
  if (build.cpu && build.motherboard) {
    const cpuSocket = resolveSocket(build.cpu);
    const moboSocket = resolveSocket(build.motherboard);

    if (cpuSocket && moboSocket && cpuSocket !== moboSocket) {
      issues.push({
        severity: "error",
        categories: ["cpu", "motherboard"],
        message: `Incompatible Socket: ${build.cpu.name} uses the ${cpuSocket} socket, but ${build.motherboard.name} is designed for ${moboSocket}. These parts cannot physically mate.`,
      });
    }
  }

  // 2. RAM Generation Compatibility (DDR4 vs DDR5)
  if (build.ram) {
    const ramGen = resolveRamGeneration(build.ram);
    const cpuSocket = build.cpu ? resolveSocket(build.cpu) : null;
    const moboSocket = build.motherboard ? resolveSocket(build.motherboard) : null;

    if (cpuSocket === "AM4" && ramGen === "DDR5") {
      issues.push({
        severity: "error",
        categories: ["cpu", "ram"],
        message: `Memory Conflict: AMD AM4 platform (${build.cpu?.name}) exclusively supports DDR4. ${build.ram.name} is DDR5 and cannot be used.`,
      });
    }
    if (moboSocket === "AM4" && ramGen === "DDR5") {
      issues.push({
        severity: "error",
        categories: ["motherboard", "ram"],
        message: `DIMM Slot Mismatch: ${build.motherboard?.name} (AM4) has DDR4 memory slots only. ${build.ram.name} (DDR5) cannot be inserted.`,
      });
    }
    if (cpuSocket === "AM5" && ramGen === "DDR4") {
      issues.push({
        severity: "error",
        categories: ["cpu", "ram"],
        message: `Memory Conflict: AMD AM5 platform (${build.cpu?.name}) strictly requires DDR5 memory. ${build.ram.name} (DDR4) is not supported.`,
      });
    }
    if (moboSocket === "AM5" && ramGen === "DDR4") {
      issues.push({
        severity: "error",
        categories: ["motherboard", "ram"],
        message: `DIMM Slot Mismatch: AM5 motherboards (${build.motherboard?.name}) feature DDR5 slots only. DDR4 memory cannot physically fit.`,
      });
    }
    if (cpuSocket === "LGA1851" && ramGen === "DDR4") {
      issues.push({
        severity: "error",
        categories: ["cpu", "ram"],
        message: `Memory Conflict: Intel Core Ultra (LGA1851) exclusively supports DDR5 memory. ${build.ram.name} is DDR4 and cannot be used.`,
      });
    }
    if (moboSocket === "LGA1851" && ramGen === "DDR4") {
      issues.push({
        severity: "error",
        categories: ["motherboard", "ram"],
        message: `DIMM Slot Mismatch: LGA1851 motherboards (${build.motherboard?.name}) feature DDR5 slots only. DDR4 memory cannot physically fit.`,
      });
    }
  }

  // 3. Motherboard & Case Form-Factor Clearance (Mini-ITX < Micro-ATX < ATX < E-ATX)
  if (build.motherboard && build.case) {
    const moboFF = resolveMotherboardFormFactor(build.motherboard);
    const caseFF = resolveCaseFormFactor(build.case);

    if (moboFF.tier > caseFF.maxTier) {
      issues.push({
        severity: "error",
        categories: ["motherboard", "case"],
        message: `Physical Fit Error: ${build.motherboard.name} is ${moboFF.label}, which cannot fit inside ${build.case.name} (Max supported: ${caseFF.label}). Choose a larger case or a smaller motherboard.`,
      });
    } else if (moboFF.tier < caseFF.primaryTier) {
      issues.push({
        severity: "warning",
        categories: ["motherboard", "case"],
        message: `Supported, Not Recommended: ${build.motherboard.name} (${moboFF.label}) is supported and will work inside ${build.case.name} (${caseFF.label}), but mounting a smaller board in a larger chassis can look awkward and leaves PCIe/expansion & VRM performance on the table.`,
      });
    }
  }

  // 4. Power Supply Headroom & Capacity
  if (build.psu) {
    const { total } = estimateSystemWattage(build);
    const psuCapacity = extractPsuCapacity(build.psu.name);

    if (psuCapacity > 0 && total > psuCapacity) {
      issues.push({
        severity: "error",
        categories: ["psu", "gpu"],
        message: `Critical Power Overdraw: Estimated peak draw is ~${total}W, exceeding the ${psuCapacity}W rating of ${build.psu.name}. Overcurrent tripping will occur.`,
      });
    } else if (psuCapacity > 0 && total > psuCapacity - 75) {
      issues.push({
        severity: "warning",
        categories: ["psu", "gpu"],
        message: `Tight Power Headroom: Estimated draw is ~${total}W, leaving under 75W buffer for ${build.psu.name} (${psuCapacity}W). Recommended: ${total + 150}W+ PSU for transient power spikes.`,
      });
    }
  }

  // 5. Thermal Cooling Headroom
  if (build.cpu && build.cooling) {
    const cpuName = build.cpu.name.toLowerCase();
    const coolerName = build.cooling.name.toLowerCase();
    const isExtremeTdp =
      cpuName.includes("14900k") ||
      cpuName.includes("9950x") ||
      cpuName.includes("14700k") ||
      cpuName.includes("7950x");
    const isBasicAirCooler = coolerName.includes("ag400") || coolerName.includes("single-tower");

    if (isExtremeTdp && isBasicAirCooler) {
      issues.push({
        severity: "warning",
        categories: ["cpu", "cooling"],
        message: `Thermal Dissipation Advisory: ${build.cpu.name} outputs up to 250W+ peak thermal load. ${build.cooling.name} may run warm under sustained load; a 240mm or 360mm Liquid AIO is recommended.`,
      });
    }
  }

  return issues;
}

function categoryIssueFor(
  issues: CompatibilityIssue[],
  key: CategoryKey
): CompatibilityIssue | undefined {
  return (
    issues.find((i) => i.severity === "error" && i.categories.includes(key)) ??
    issues.find((i) => i.categories.includes(key))
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Custom PC Builder Component                                          */
/* -------------------------------------------------------------------------- */

export default function PCBuilderPage() {
  const [components, setComponents] = useState<ComponentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [build, setBuild] = useState<Build>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { user, signInWithGoogle } = useAuth();
  const { showToast } = useFeedback();
  const [showSignInPrompt, setShowSignInPrompt] = useState(false);

  // Searchable Picker Modal State (for 32k+ PCPartPicker catalog)
  const [pickerCategory, setPickerCategory] = useState<CategoryConfig | null>(null);
  const [pickerSearch, setPickerSearch] = useState("");
  const [pickerResults, setPickerResults] = useState<ComponentRow[]>([]);
  const [pickerLoading, setPickerLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchComponents() {
      // Load up to 60 options per category in parallel so all 9 slots stay fast at 30k+ catalog scale
      const responses = await Promise.all(
        CATEGORIES.map((cat) =>
          supabase
            .from("components")
            .select("*")
            .eq("active", true)
            .eq("category", cat.key)
            .gt("stock", 0)
            .order("price", { ascending: true })
            .limit(60)
        )
      );

      if (cancelled) return;

      const combined: ComponentRow[] = [];
      const seenIds = new Set<number>();
      for (const res of responses) {
        if (res.data) {
          for (const row of res.data) {
            seenIds.add(row.id);
            combined.push({
              ...row,
              warranty: row.warranty || resolveComponentWarranty(row),
            } as ComponentRow);
          }
        }
      }

      // Pre-populate parts if navigated from FPS Calculator (?gpu=...&cpu=...&ram=...&storage=...)
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const prefillKeys: Array<"gpu" | "cpu" | "ram" | "storage"> = ["gpu", "cpu", "ram", "storage"];
        const requestedIds = prefillKeys
          .map((k) => Number(params.get(k)))
          .filter((id) => Number.isFinite(id) && id > 0);

        if (requestedIds.length > 0) {
          const missingIds = requestedIds.filter((id) => !seenIds.has(id));
          if (missingIds.length > 0) {
            const { data: extraRows } = await supabase
              .from("components")
              .select("*")
              .in("id", missingIds);
            for (const row of extraRows ?? []) {
              if (!seenIds.has(row.id)) {
                seenIds.add(row.id);
                combined.push({
                  ...row,
                  warranty: row.warranty || resolveComponentWarranty(row),
                } as ComponentRow);
              }
            }
          }

          if (!cancelled) {
            const prefillBuild: Build = {};
            for (const k of prefillKeys) {
              const id = Number(params.get(k));
              const match = combined.find((c) => c.id === id && c.category === k);
              if (match) prefillBuild[k] = match;
            }
            if (Object.keys(prefillBuild).length > 0) {
              setBuild(prefillBuild);
            }
          }
        }
      }

      if (!cancelled) {
        setComponents(combined);
        setLoading(false);
      }
    }

    fetchComponents();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!pickerCategory) return;
    let cancelled = false;
    const catKey = pickerCategory.key;

    const timer = setTimeout(async () => {
      setPickerLoading(true);
      let query = supabase
        .from("components")
        .select("*")
        .eq("active", true)
        .eq("category", catKey)
        .gt("stock", 0);

      const q = pickerSearch.trim();
      if (q) {
        query = query.ilike("name", `%${q}%`);
      }

      const { data } = await query.order("price", { ascending: true }).limit(60);
      if (cancelled) return;

      setPickerResults(
        ((data ?? []) as ComponentRow[]).map((row) => ({
          ...row,
          warranty: row.warranty || resolveComponentWarranty(row),
        }))
      );
      setPickerLoading(false);
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pickerCategory, pickerSearch]);

  const issues = useMemo(() => getCompatibilityIssues(build), [build]);
  const blockingIssues = useMemo(() => issues.filter((i) => i.severity === "error"), [issues]);
  const warningIssues = useMemo(() => issues.filter((i) => i.severity === "warning"), [issues]);
  const total = calculateTotal(build);
  const complete = isBuildComplete(build);
  const hasBlockingIssues = blockingIssues.length > 0;
  const selectedCount = CATEGORIES.filter((c) => build[c.key]).length;
  const percent = Math.round((selectedCount / CATEGORIES.length) * 100);
  const isVerified = complete && !hasBlockingIssues;

  const wattageTelemetry = useMemo(() => estimateSystemWattage(build), [build]);
  const psuCapacity = extractPsuCapacity(build.psu?.name);
  const psuLoadPercent = psuCapacity > 0 ? Math.round((wattageTelemetry.total / psuCapacity) * 100) : 0;

  function selectComponentFromPicker(catKey: CategoryKey, item: ComponentRow) {
    setComponents((prev) => (prev.some((p) => p.id === item.id) ? prev : [...prev, item]));
    setBuild((prev) => ({
      ...prev,
      [catKey]: item,
    }));
    setPickerCategory(null);
    setPickerSearch("");
  }

  function optionsFor(category: CategoryKey): ComponentRow[] {
    const base = components.filter((c) => c.category === category && (c.stock ?? 1) > 0);
    const chosen = build[category];
    if (chosen && !base.some((b) => b.id === chosen.id)) {
      return [chosen, ...base];
    }
    return base;
  }

  function handleChange(category: CategoryKey, componentId: string) {
    if (!componentId) {
      setBuild((prev) => {
        const copy = { ...prev };
        delete copy[category];
        return copy;
      });
      return;
    }

    const item = components.find((c) => c.id === Number(componentId));
    if (!item) return;

    setBuild((prev) => ({
      ...prev,
      [category]: item,
    }));
  }

  function handleReset() {
    setBuild({});
  }

  async function handleAddToCart() {
    if (!complete || hasBlockingIssues) return;

    if (!user) {
      setShowSignInPrompt(true);
      return;
    }

    const buildSummary = CATEGORIES.map((c) => `${c.label}: ${build[c.key]?.name}`).join(", ");

    const { ok, error: insertError } = await addOrIncrementCartItem(supabase, {
      userId: user.id,
      name: `Custom PC Build (${build.cpu?.name} + ${build.gpu?.name} | ${buildSummary})`,
      price: total,
      quantity: 1,
    });

    if (!ok) {
      showToast("Couldn't add to cart: " + (insertError || "Unknown error"), "error");
      return;
    }

    if (typeof window !== "undefined") window.dispatchEvent(new Event("zen-cart-updated"));
    setToastMessage("Custom PC build successfully added to cart!");
    setTimeout(() => setToastMessage(null), 4000);
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* Cyberpunk Header */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-zinc-950 via-black to-black py-7">
        <div className="pointer-events-none absolute top-0 right-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.14)_0%,transparent_70%)]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-red-400">
                <Sparkles className="h-3 w-3 text-red-500" />
                Live Architecture & Compatibility Engine
              </div>

              <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
                Custom <span className="text-red-500">PC Builder</span>
              </h1>

              <p className="mt-1.5 max-w-2xl text-xs sm:text-sm text-zinc-400">
                Configure your dream gaming rig with real-time socket verification,
                thermal dissipation calculations, and power supply headroom analysis.
              </p>
            </div>

            {/* Quick Action Reset */}
            {selectedCount > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-400 hover:border-red-500/50 hover:text-white transition"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-red-500" />
                  <span>Reset Configuration</span>
                </button>
              </div>
            )}
          </div>

          {/* Build Completion Bar */}
          <div className="mt-5 rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-3.5 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                Build Configuration Progress ({selectedCount} of {CATEGORIES.length} parts)
              </span>
              <span className="text-red-500">{percent}% Complete</span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-zinc-800/80">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-600 to-amber-500 transition-all duration-500 shadow-sm shadow-red-600/50"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Builder Grid */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Component Pickers (7 Cols) */}
          <div className="space-y-3 lg:col-span-8">
            <div className="rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-zinc-950 via-zinc-900/60 to-zinc-950 p-4 sm:p-5 shadow-xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
                <h2 className="text-lg font-bold text-white">Select Your Hardware Components</h2>
                <span className="text-xs text-zinc-400">All prices include assembly & testing</span>
              </div>

              <div className="mt-4 space-y-3">
                {loading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-24 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50"
                    />
                  ))
                ) : CATEGORIES.map((cat) => {
                  const options = optionsFor(cat.key);
                  const selected = build[cat.key];
                  const slotIssue = categoryIssueFor(issues, cat.key);
                  const conflictError = slotIssue?.severity === "error";
                  const conflictWarning = slotIssue?.severity === "warning";
                  const Icon = cat.icon;

                  return (
                    <div
                      key={cat.key}
                      className={`relative rounded-2xl border p-3.5 sm:p-4 transition-all duration-200 ${
                        conflictError
                          ? "border-red-600/80 bg-red-950/20 shadow-md shadow-red-950/30"
                          : conflictWarning
                          ? "border-amber-500/60 bg-amber-950/15 shadow-md shadow-amber-950/20"
                          : selected
                          ? "border-zinc-700 bg-zinc-900/90"
                          : "border-zinc-800/80 bg-zinc-950/60 hover:border-zinc-700"
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        {/* Category Label */}
                        <div className="flex items-center gap-3 sm:w-44 shrink-0">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border text-xs font-bold ${
                              selected
                                ? "border-red-500/40 bg-red-600/20 text-red-400"
                                : "border-zinc-800 bg-zinc-900 text-zinc-400"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-white">
                              {cat.label}
                            </span>
                            <div className="text-[10px] text-zinc-400">
                              {selected ? selected.brand || "Selected" : "Required"}
                            </div>
                          </div>
                        </div>

                        {/* Dropdown + Browse Search Modal Trigger */}
                        <div className="flex flex-1 items-center gap-2">
                          <select
                            value={selected ? selected.id : ""}
                            onChange={(e) => handleChange(cat.key, e.target.value)}
                            className="w-full min-w-0 rounded-xl border border-zinc-800 bg-black/80 px-3 py-2 text-xs font-medium text-white shadow-inner focus:border-red-500 focus:outline-none"
                          >
                            <option value="">-- Choose {cat.label} --</option>
                            {options.map((opt) => (
                              <option key={opt.id} value={opt.id} disabled={opt.stock <= 0}>
                                {opt.name} ({formatPrice(opt.price)}){opt.stock <= 0 ? " • Out of stock" : ""}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => {
                              setPickerCategory(cat);
                              setPickerSearch("");
                            }}
                            title={`Search all ${cat.label} options`}
                            className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-900 px-2.5 py-2 text-[11px] font-bold text-zinc-200 hover:border-red-500 hover:text-white"
                          >
                            <Search className="h-3.5 w-3.5 text-red-400" />
                            <span className="hidden sm:inline">Browse</span>
                          </button>
                        </div>

                        {/* Price Badge */}
                        <div className="flex items-center justify-between sm:w-28 sm:justify-end">
                          {selected ? (
                            <PriceTag
                              price={selected.price}
                              mrp={selected.mrp}
                              priceClassName="text-sm font-black text-red-500"
                            />
                          ) : (
                            <span className="text-sm font-black text-red-500">₹0</span>
                          )}
                        </div>
                      </div>

                      {/* Component Specs Details Pill */}
                      {selected && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-800/60 pt-2 text-[11px] text-zinc-400">
                          {selected.socket && (
                            <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5">
                              Socket: <strong className="text-zinc-200">{selected.socket}</strong>
                            </span>
                          )}
                          {selected.form_factor && (
                            <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5">
                              Form Factor: <strong className="text-zinc-200">{selected.form_factor}</strong>
                            </span>
                          )}
                          {selected.wattage && (
                            <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5">
                              Power: <strong className="text-zinc-200">{selected.wattage}</strong>
                            </span>
                          )}
                          {selected.capacity && (
                            <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5">
                              Capacity: <strong className="text-zinc-200">{selected.capacity}</strong>
                            </span>
                          )}
                          {cat.key === "ram" && (
                            <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5">
                              Standard: <strong className="text-emerald-400">{resolveRamGeneration(selected) || "DDR"}</strong>
                            </span>
                          )}
                          <span className="rounded-md border border-amber-900/40 bg-amber-950/30 px-2 py-0.5 text-[10px] text-amber-300">
                            Brand Warranty: <strong className="text-white">{selected.warranty || resolveComponentWarranty(selected)}</strong>
                          </span>
                        </div>
                      )}

                      {/* Explicit Conflict or Advisory Alert on Component Card */}
                      {slotIssue && (
                        <div
                          className={`mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs ${
                            slotIssue.severity === "error"
                              ? "border-red-500/40 bg-red-950/50 text-red-300"
                              : "border-amber-500/40 bg-amber-950/40 text-amber-200"
                          }`}
                        >
                          <AlertTriangle
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              slotIssue.severity === "error" ? "text-red-400" : "text-amber-400"
                            }`}
                          />
                          <div className="leading-relaxed">
                            <strong
                              className={`block font-semibold mb-0.5 ${
                                slotIssue.severity === "error" ? "text-red-200" : "text-amber-300"
                              }`}
                            >
                              {slotIssue.severity === "error"
                                ? "Compatibility Error (Blocked)"
                                : "Supported, Not Recommended"}
                            </strong>
                            {slotIssue.message}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Telemetry, Power & Checkout Summary (4 Cols) */}
          <div className="space-y-6 lg:col-span-4">
            {/* Live System Power & Wattage Telemetry Card */}
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <Zap className="h-4 w-4 text-amber-400" />
                  System Power Telemetry
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                  {wattageTelemetry.total}W Peak
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>GPU Estimated Load:</span>
                  <span className="font-bold text-zinc-200">{wattageTelemetry.gpuWatts}W</span>
                </div>
                <div className="flex justify-between">
                  <span>CPU Estimated Load:</span>
                  <span className="font-bold text-zinc-200">{wattageTelemetry.cpuWatts}W</span>
                </div>
                <div className="flex justify-between">
                  <span>Motherboard, RAM & Fans:</span>
                  <span className="font-bold text-zinc-200">{wattageTelemetry.otherWatts}W</span>
                </div>

                {psuCapacity > 0 && (
                  <div className="pt-2 border-t border-zinc-800/60">
                    <div className="flex justify-between text-xs">
                      <span>PSU Utilization ({psuCapacity}W):</span>
                      <span className={`font-bold ${psuLoadPercent > 85 ? "text-red-500" : "text-emerald-400"}`}>
                        {psuLoadPercent}% Load
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          psuLoadPercent > 85 ? "bg-red-600" : "bg-emerald-500"
                        }`}
                        style={{ width: `${Math.min(100, psuLoadPercent)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Build Summary & Checkout Card */}
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl">
              <h3 className="flex items-center gap-2.5 text-lg font-bold text-white border-b border-zinc-800/80 pb-4">
                <ShieldCheck className="h-5 w-5 text-red-500" />
                Build Summary & Total
              </h3>

              {/* Itemized Hardware Checklist */}
              <div className="mt-4 space-y-2.5 text-xs border-b border-zinc-800/80 pb-4">
                {CATEGORIES.map((cat) => {
                  const item = build[cat.key];
                  return (
                    <div key={cat.key} className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-zinc-400 shrink-0">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item ? "bg-red-500 shadow-xs shadow-red-500" : "bg-zinc-700"
                          }`}
                        />
                        {cat.label}
                      </span>
                      <span
                        className={`truncate text-right text-[11px] font-medium ${
                          item ? "text-white" : "text-zinc-600"
                        }`}
                      >
                        {item ? item.name : "Not selected"}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Compatibility Status Box */}
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-2xl border p-4 text-xs font-medium ${
                  hasBlockingIssues
                    ? "border-red-500/40 bg-red-950/40 text-red-400"
                    : warningIssues.length > 0
                    ? "border-amber-500/40 bg-amber-950/30 text-amber-200"
                    : isVerified
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-400"
                }`}
              >
                {hasBlockingIssues ? (
                  <div className="space-y-2.5 w-full">
                    <div className="flex items-center gap-2 text-red-400">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" />
                      <strong className="block text-red-300 font-bold uppercase tracking-wider text-[11px]">
                        Blocking Compatibility Error ({blockingIssues.length})
                      </strong>
                    </div>
                    <ul className="space-y-2 border-t border-red-500/20 pt-2 text-[11px] text-red-200/90">
                      {blockingIssues.map((issue, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="text-red-500 font-bold mt-0.5">•</span>
                          <span>{issue.message}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : warningIssues.length > 0 ? (
                  <div className="space-y-2 w-full">
                    <div className="flex items-center gap-2 text-amber-400">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
                      <strong className="block text-amber-300 font-bold uppercase tracking-wider text-[11px]">
                        Supported With Advisories ({warningIssues.length})
                      </strong>
                    </div>
                    <ul className="space-y-1.5 border-t border-amber-500/20 pt-2 text-[11px] text-amber-200/90">
                      {warningIssues.map((issue, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="text-amber-400 font-bold mt-0.5">•</span>
                          <span>{issue.message}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : isVerified ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                    <div>
                      <strong className="block text-emerald-300">100% Architecture Compatible</strong>
                      All components matched for physical clearance, socket synergy, and thermal headroom.
                    </div>
                  </>
                ) : (
                  <>
                    <Sliders className="h-4 w-4 shrink-0 mt-0.5 text-zinc-400" />
                    <span>Select all {CATEGORIES.length} components to run automated hardware clearance verification.</span>
                  </>
                )}
              </div>

              {/* Price Details */}
              <div className="mt-6 border-t border-zinc-800/80 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Total Build Cost:
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-red-500">
                    {formatPrice(total)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-zinc-500">
                  Includes assembly, thermal paste, 48h stress-testing, and GST.
                </p>
              </div>

              {/* Action Button */}
              <button
                type="button"
                disabled={!complete || hasBlockingIssues}
                onClick={handleAddToCart}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 sm:py-3.5 text-xs sm:text-sm font-bold transition shadow-lg ${
                  !complete || hasBlockingIssues
                    ? "cursor-not-allowed border border-zinc-800 bg-zinc-900 text-zinc-500 opacity-60"
                    : "bg-red-600 text-white shadow-red-600/30 hover:bg-red-700"
                }`}
              >
                <ShoppingCart className="h-4 w-4" />
                <span>
                  {hasBlockingIssues
                    ? "Resolve Blocking Compatibility Error"
                    : complete
                    ? "Add Custom Build To Cart"
                    : `Select Remaining Parts (${selectedCount}/${CATEGORIES.length})`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-2xl border border-emerald-500/40 bg-zinc-950/95 p-4 shadow-2xl transition-all duration-300">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          <div>
            <h4 className="text-xs font-bold text-white">{toastMessage}</h4>
            <p className="text-[11px] text-zinc-400">Ready in cart for card or bank transfer checkout.</p>
          </div>
          <a
            href="/cart"
            className="ml-2 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
          >
            View Cart
          </a>
        </div>
      )}

      <SignInPromptModal
        open={showSignInPrompt}
        onClose={() => setShowSignInPrompt(false)}
        onSignIn={signInWithGoogle}
        title="Sign In to Continue"
        description="Sign in with your Google account to save this custom configuration and place your order."
      />

      {/* Searchable 32k+ Catalog Component Picker Modal */}
      {pickerCategory && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">
                  Full Catalog Picker
                </span>
                <h3 className="text-base font-bold text-white">
                  Choose {pickerCategory.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPickerCategory(null)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-zinc-800 p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  autoFocus
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder={`Search all ${pickerCategory.label} models (e.g. RTX 5080, RX 9070, E-ATX)...`}
                  className="w-full rounded-xl border border-zinc-800 bg-black pl-9 pr-3 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {pickerLoading ? (
                <p className="py-10 text-center text-xs text-zinc-400">
                  Searching catalog...
                </p>
              ) : pickerResults.length === 0 ? (
                <p className="py-10 text-center text-xs text-zinc-500">
                  No matching {pickerCategory.label} items found.
                </p>
              ) : (
                pickerResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectComponentFromPicker(pickerCategory.key, item)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-left transition hover:border-red-500/50 hover:bg-zinc-900"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white">{item.name}</p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        {[item.brand, item.socket, item.form_factor, item.capacity, item.wattage]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    </div>
                    <PriceTag
                      price={item.price}
                      mrp={item.mrp}
                      priceClassName="text-xs sm:text-sm font-black text-red-500"
                    />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
