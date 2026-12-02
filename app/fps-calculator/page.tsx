// app/fps-calculator/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import {
  Tv,
  Cpu,
  Sliders,
  HardDrive,
  Search,
  AlertTriangle,
  CheckCircle2,
  X,
  ChevronDown,
  Check,
  ArrowRight,
  Wrench,
} from "lucide-react";

type ComponentItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  capacity?: string | null;
  speed?: string | null;
  form_factor?: string | null;
  benchmark_score: number | null;
};

// Fallback calibration benchmarks for known models
const KNOWN_GPU_BENCHMARKS: Record<string, { score: number; vram: string }> = {
  "5090": { score: 100, vram: "32GB" },
  "4090": { score: 94, vram: "24GB" },
  "5080": { score: 91, vram: "16GB" },
  "7900 xtx": { score: 88, vram: "24GB" },
  "4080 super": { score: 87, vram: "16GB" },
  "4080": { score: 86, vram: "16GB" },
  "4070 ti super": { score: 79, vram: "16GB" },
  "7900 xt": { score: 78, vram: "20GB" },
  "7900 gre": { score: 70, vram: "16GB" },
  "4070 super": { score: 68, vram: "12GB" },
  "7800 xt": { score: 67, vram: "16GB" },
  "4070": { score: 62, vram: "12GB" },
  "7700 xt": { score: 58, vram: "12GB" },
  "4060 ti": { score: 48, vram: "16GB" },
  "7600 xt": { score: 46, vram: "16GB" },
  "arc a770": { score: 43, vram: "16GB" },
  "7600": { score: 40, vram: "8GB" },
  "4060": { score: 38, vram: "8GB" },
  "6600": { score: 34, vram: "8GB" },
  "3050": { score: 26, vram: "6GB" },
};

const KNOWN_CPU_BENCHMARKS: Record<string, { ipcScore: number }> = {
  "9950x3d2": { ipcScore: 100 },
  "9950x3d": { ipcScore: 98 },
  "9800x3d": { ipcScore: 100 },
  "7950x3d": { ipcScore: 94 },
  "7800x3d": { ipcScore: 95 },
  "9950x": { ipcScore: 94 },
  "9900x": { ipcScore: 92 },
  "9700x": { ipcScore: 91 },
  "7950x": { ipcScore: 91 },
  "14900k": { ipcScore: 94 },
  "14700k": { ipcScore: 90 },
  "13700k": { ipcScore: 86 },
  "7700x": { ipcScore: 85 },
  "7600x": { ipcScore: 80 },
  "7600": { ipcScore: 75 },
  "5800x3d": { ipcScore: 82 },
  "5700x3d": { ipcScore: 78 },
  "5600": { ipcScore: 60 },
  "12400f": { ipcScore: 62 },
};

const RESOLUTIONS = [
  { key: "1080p", label: "1080p (FHD)", multiplier: 1.0 },
  { key: "1440p", label: "1440p (2K)", multiplier: 0.78 },
  { key: "4k", label: "4K (UHD)", multiplier: 0.52 },
];

const PRESETS = [
  { key: "comp", label: "Competitive", multiplier: 1.0 },
  { key: "high", label: "High / Ultra", multiplier: 0.78 },
];

// Master benchmark anchor calibration
const GAMES = [
  { key: "cs2", label: "Counter-Strike 2 (CS:GO)", godTierFps: 890, gpuWeight: 0.45, memHeavy: false, streamHeavy: false },
  { key: "valorant", label: "Valorant", godTierFps: 1050, gpuWeight: 0.35, memHeavy: false, streamHeavy: false },
  { key: "bo6", label: "Call of Duty: Black Ops 6", godTierFps: 420, gpuWeight: 0.65, memHeavy: true, streamHeavy: true },
  { key: "cyberpunk", label: "Cyberpunk 2077 (DLSS)", godTierFps: 240, gpuWeight: 0.8, memHeavy: true, streamHeavy: true },
  { key: "fortnite", label: "Fortnite (Performance)", godTierFps: 720, gpuWeight: 0.45, memHeavy: false, streamHeavy: true },
  { key: "gta5", label: "Grand Theft Auto V", godTierFps: 220, gpuWeight: 0.55, memHeavy: true, streamHeavy: true },
  { key: "apex", label: "Apex Legends", godTierFps: 300, gpuWeight: 0.5, memHeavy: false, streamHeavy: false },
  { key: "r6siege", label: "Rainbow Six Siege", godTierFps: 880, gpuWeight: 0.5, memHeavy: false, streamHeavy: false },
];

interface RamAnalysis {
  totalGb: number;
  gen: "DDR5" | "DDR4" | "DDR3";
  speedMhz: number;
  isSingleChannel: boolean;
  avgMultiplier: number;
  heavyAvgMultiplier: number;
  low1Multiplier: number;
  badgeText: string;
  warning: string | null;
}

interface StorageAnalysis {
  capacityGb: number;
  tier: "PCIe 5.0 NVMe" | "NVMe SSD" | "SATA SSD" | "HDD";
  avgMultiplier: number;
  streamAvgMultiplier: number;
  low1Multiplier: number;
  loadSpeedLabel: string;
  badgeText: string;
  warning: string | null;
}

/** Parse capacity, DDR generation, speed and channel topology from a RAM catalog row. */
function analyzeRam(ram?: ComponentItem): RamAnalysis {
  if (!ram) {
    return {
      totalGb: 32,
      gen: "DDR5",
      speedMhz: 6000,
      isSingleChannel: false,
      avgMultiplier: 1.0,
      heavyAvgMultiplier: 1.0,
      low1Multiplier: 1.0,
      badgeText: "32GB · DDR5-6000",
      warning: null,
    };
  }

  const combined = `${ram.name} ${ram.capacity ?? ""} ${ram.speed ?? ""}`.toLowerCase();

  // Extract total GB (prefer top-level total before stick breakdown like "32 GB (2x16GB)")
  let totalGb = 16;
  const multiMatch = combined.match(/(\d+)\s*x\s*(\d+)\s*gb/i);
  const directMatch = combined.match(/\b(\d+)\s*gb\b/i);
  if (directMatch) {
    totalGb = Number(directMatch[1]);
  } else if (multiMatch) {
    totalGb = Number(multiMatch[1]) * Number(multiMatch[2]);
  }

  const isSingleChannel = /\b1\s*x\s*\d+\s*gb\b/i.test(combined);
  const gen: "DDR5" | "DDR4" | "DDR3" = combined.includes("ddr3")
    ? "DDR3"
    : combined.includes("ddr4")
    ? "DDR4"
    : "DDR5";

  const mhzMatch = combined.match(/(?:ddr[345][\s-]*)?(\d{4})\s*(?:mhz|mt\/s)?/i);
  let speedMhz = mhzMatch ? Number(mhzMatch[1]) : gen === "DDR5" ? 5600 : gen === "DDR4" ? 3200 : 1600;
  if (speedMhz < 1000) speedMhz = gen === "DDR5" ? 5600 : 3200;

  let avgMultiplier = 1.0;
  let heavyAvgMultiplier = 1.0;
  let low1Multiplier = 1.0;
  const warnings: string[] = [];

  if (totalGb <= 4) {
    avgMultiplier *= 0.62;
    heavyAvgMultiplier *= 0.45;
    low1Multiplier *= 0.42;
    warnings.push("4GB RAM triggers severe OS paging and stutters in modern games (16GB+ recommended).");
  } else if (totalGb <= 8) {
    avgMultiplier *= 0.91;
    heavyAvgMultiplier *= 0.8;
    low1Multiplier *= 0.72;
    warnings.push("8GB RAM constrains background headroom and heavy AAA titles (16GB–32GB advised).");
  } else if (totalGb <= 16) {
    avgMultiplier *= 1.0;
    heavyAvgMultiplier *= 0.96;
    low1Multiplier *= 0.94;
  } else {
    avgMultiplier *= 1.01;
    heavyAvgMultiplier *= 1.02;
    low1Multiplier *= 1.03;
  }

  if (isSingleChannel) {
    avgMultiplier *= 0.93;
    heavyAvgMultiplier *= 0.91;
    low1Multiplier *= 0.86;
    warnings.push("Single-stick (1x) RAM cuts memory bandwidth in half (~10–14% 1% low drop).");
  }

  if (gen === "DDR3") {
    avgMultiplier *= 0.88;
    heavyAvgMultiplier *= 0.85;
    low1Multiplier *= 0.84;
  } else if (gen === "DDR5" && speedMhz >= 6000) {
    avgMultiplier *= 1.02;
    low1Multiplier *= 1.03;
  } else if (gen === "DDR4" && speedMhz < 2800) {
    avgMultiplier *= 0.96;
    low1Multiplier *= 0.95;
  }

  return {
    totalGb,
    gen,
    speedMhz,
    isSingleChannel,
    avgMultiplier,
    heavyAvgMultiplier,
    low1Multiplier,
    badgeText: `${totalGb}GB ${gen}-${speedMhz}${isSingleChannel ? " (1ch)" : ""}`,
    warning: warnings.length > 0 ? warnings[0] : null,
  };
}

/** Classify SSD/HDD storage tier and streaming constraints from a storage row. */
function analyzeStorage(storage?: ComponentItem): StorageAnalysis {
  if (!storage) {
    return {
      capacityGb: 1000,
      tier: "NVMe SSD",
      avgMultiplier: 1.0,
      streamAvgMultiplier: 1.0,
      low1Multiplier: 1.0,
      loadSpeedLabel: "~3–5s Load",
      badgeText: "1TB · NVMe SSD",
      warning: null,
    };
  }

  const combined = `${storage.name} ${storage.capacity ?? ""} ${storage.speed ?? ""} ${storage.form_factor ?? ""}`.toLowerCase();

  let capacityGb = 1000;
  const tbMatch = combined.match(/(\d+(?:\.\d+)?)\s*tb\b/i);
  const gbMatch = combined.match(/(\d+)\s*gb\b/i);
  if (tbMatch) capacityGb = Math.round(Number(tbMatch[1]) * 1000);
  else if (gbMatch) capacityGb = Number(gbMatch[1]);

  let tier: StorageAnalysis["tier"] = "NVMe SSD";
  if (
    combined.includes("hdd") ||
    combined.includes("rpm") ||
    combined.includes("barracuda") ||
    combined.includes("ironwolf") ||
    combined.includes("skyhawk") ||
    combined.includes("3.5") ||
    (combined.includes("sata") && !combined.includes("ssd") && !combined.includes("m.2") && capacityGb >= 2000 && storage.price < 12000)
  ) {
    tier = "HDD";
  } else if (combined.includes("pcie 5") || combined.includes("gen5")) {
    tier = "PCIe 5.0 NVMe";
  } else if (combined.includes("nvme") || combined.includes("pcie") || combined.includes("m.2")) {
    tier = "NVMe SSD";
  } else {
    tier = "SATA SSD";
  }

  let avgMultiplier = 1.0;
  let streamAvgMultiplier = 1.0;
  let low1Multiplier = 1.0;
  let loadSpeedLabel = "~3–5s Load";
  let warning: string | null = null;

  if (tier === "PCIe 5.0 NVMe") {
    avgMultiplier = 1.0;
    streamAvgMultiplier = 1.01;
    low1Multiplier = 1.02;
    loadSpeedLabel = "~1.5–3s Load";
  } else if (tier === "NVMe SSD") {
    avgMultiplier = 1.0;
    streamAvgMultiplier = 1.0;
    low1Multiplier = 1.0;
    loadSpeedLabel = "~3–5s Load";
  } else if (tier === "SATA SSD") {
    avgMultiplier = 0.99;
    streamAvgMultiplier = 0.97;
    low1Multiplier = 0.94;
    loadSpeedLabel = "~7–12s Load";
  } else {
    avgMultiplier = 0.95;
    streamAvgMultiplier = 0.86;
    low1Multiplier = 0.68;
    loadSpeedLabel = "~25–55s Load (HDD)";
    warning = "Mechanical HDD detected: expect slow level loads and heavy texture-streaming 1% low drops in modern AAA titles.";
  }

  if (!warning && capacityGb < 256) {
    low1Multiplier *= 0.94;
    warning = "Low storage capacity (< 256GB) limits Windows pagefile & modern 100GB+ game installs.";
  }

  const capLabel = capacityGb >= 1000 ? `${(capacityGb / 1000).toFixed(capacityGb % 1000 === 0 ? 0 : 1)}TB` : `${capacityGb}GB`;

  return {
    capacityGb,
    tier,
    avgMultiplier,
    streamAvgMultiplier,
    low1Multiplier,
    loadSpeedLabel,
    badgeText: `${capLabel} · ${tier}`,
    warning,
  };
}

interface SearchableHardwareFieldProps {
  label: string;
  icon: React.ReactNode;
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  items: ComponentItem[];
  selectedItem?: ComponentItem;
  onSelectId: (id: number) => void;
  specBadge?: string;
}

/** Custom searchable dropdown: search bar sits inside the popup list and closes immediately on item selection. */
function SearchableHardwareField({
  label,
  icon,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  items,
  selectedItem,
  onSelectId,
  specBadge,
}: SearchableHardwareFieldProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const q = searchValue.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!q) return items;
    return items.filter((item) => item.name.toLowerCase().includes(q));
  }, [items, q]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 0);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSelect(id: number) {
    onSelectId(id);
    onSearchChange("");
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
          {icon}
          {label}
        </label>
        {specBadge && (
          <span className="rounded-md border border-zinc-700/80 bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
            {specBadge}
          </span>
        )}
      </div>

      {/* Dropdown Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
          open
            ? "border-red-500 bg-black text-white ring-1 ring-red-500/40"
            : "border-zinc-800 bg-black text-white hover:border-zinc-700"
        }`}
      >
        <span className="truncate">{selectedItem?.name ?? "Select component..."}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${open ? "rotate-180 text-red-400" : ""}`}
        />
      </button>

      {/* Dropdown Popup with Integrated Search Bar */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-40 mt-1.5 overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950 shadow-2xl">
          <div className="border-b border-zinc-800 bg-zinc-900/90 p-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                ref={inputRef}
                type="text"
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-lg border border-zinc-700 bg-black py-1.5 pl-8 pr-14 text-[11px] text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                {q && (
                  <span className="text-[10px] font-semibold text-zinc-500">
                    {filtered.length}
                  </span>
                )}
                {searchValue && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    aria-label={`Clear ${label} search`}
                    className="text-zinc-500 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto p-1 space-y-0.5">
            {filtered.length === 0 ? (
              <p className="px-3 py-3 text-center text-[11px] text-zinc-500">
                No matches found in catalog.
              </p>
            ) : (
              filtered.slice(0, 120).map((item) => {
                const active = item.id === selectedItem?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] transition ${
                      active
                        ? "bg-red-600/20 font-bold text-white border border-red-500/40"
                        : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span className="truncate">{item.name}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.capacity && (
                        <span className="text-[10px] text-zinc-500">{item.capacity}</span>
                      )}
                      {active && <Check className="h-3.5 w-3.5 text-red-400" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function FpsCalculatorPage() {
  const [cpus, setCpus] = useState<ComponentItem[]>([]);
  const [gpus, setGpus] = useState<ComponentItem[]>([]);
  const [rams, setRams] = useState<ComponentItem[]>([]);
  const [storages, setStorages] = useState<ComponentItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedCpuId, setSelectedCpuId] = useState<number | null>(null);
  const [selectedGpuId, setSelectedGpuId] = useState<number | null>(null);
  const [selectedRamId, setSelectedRamId] = useState<number | null>(null);
  const [selectedStorageId, setSelectedStorageId] = useState<number | null>(null);

  const [gpuSearch, setGpuSearch] = useState("");
  const [cpuSearch, setCpuSearch] = useState("");
  const [ramSearch, setRamSearch] = useState("");
  const [storageSearch, setStorageSearch] = useState("");

  const [resolutionKey, setResolutionKey] = useState("1080p");
  const [presetKey, setPresetKey] = useState("comp");

  useEffect(() => {
    let cancelled = false;

    async function fetchInventory() {
      const [cpuRes, gpuRes, ramRes, storageRes] = await Promise.all([
        supabase
          .from("components")
          .select("id, name, category, price, benchmark_score")
          .eq("category", "cpu")
          .eq("active", true)
          .order("benchmark_score", { ascending: false, nullsFirst: false })
          .order("price", { ascending: false })
          .limit(600),
        supabase
          .from("components")
          .select("id, name, category, price, benchmark_score")
          .eq("category", "gpu")
          .eq("active", true)
          .order("benchmark_score", { ascending: false, nullsFirst: false })
          .order("price", { ascending: false })
          .limit(800),
        supabase
          .from("components")
          .select("id, name, category, price, capacity, speed, benchmark_score")
          .eq("category", "ram")
          .eq("active", true)
          .order("benchmark_score", { ascending: false, nullsFirst: false })
          .order("price", { ascending: false })
          .limit(1000),
        supabase
          .from("components")
          .select("id, name, category, price, capacity, speed, form_factor, benchmark_score")
          .eq("category", "storage")
          .eq("active", true)
          .order("benchmark_score", { ascending: false, nullsFirst: false })
          .order("price", { ascending: false })
          .limit(1000),
      ]);

      if (cancelled) return;

      if (cpuRes.error || gpuRes.error || ramRes.error || storageRes.error) {
        console.error(
          "Failed to fetch FPS calculator catalog:",
          cpuRes.error || gpuRes.error || ramRes.error || storageRes.error
        );
      }

      const cpuList = [...((cpuRes.data ?? []) as ComponentItem[])].sort((a, b) => b.price - a.price);
      const gpuList = [...((gpuRes.data ?? []) as ComponentItem[])].sort((a, b) => b.price - a.price);
      const ramList = [...((ramRes.data ?? []) as ComponentItem[])].sort((a, b) => b.price - a.price);
      const storageList = [...((storageRes.data ?? []) as ComponentItem[])].sort((a, b) => b.price - a.price);

      setCpus(cpuList);
      setGpus(gpuList);
      setRams(ramList);
      setStorages(storageList);

      // Default to a balanced popular pick when available (prefer ~32GB RAM / ~1TB-2TB NVMe)
      const defaultRam =
        ramList.find((r) => /32\s*gb/i.test(r.name) && /ddr5/i.test(r.name)) ?? ramList[0];
      const defaultStorage =
        storageList.find((s) => /nvme|pcie 4/i.test(`${s.name} ${s.speed ?? ""}`) && /2tb|1tb/i.test(s.name)) ??
        storageList[0];

      setSelectedGpuId((prev) => prev ?? gpuList[0]?.id ?? null);
      setSelectedCpuId((prev) => prev ?? cpuList[0]?.id ?? null);
      setSelectedRamId((prev) => prev ?? defaultRam?.id ?? null);
      setSelectedStorageId((prev) => prev ?? defaultStorage?.id ?? null);
      setLoading(false);
    }

    fetchInventory();
    return () => {
      cancelled = true;
    };
  }, []);

  // Live catalog search fallback for categories with 1,000+ rows (GPU, RAM, Storage, CPU)
  useEffect(() => {
    const queries: Array<{
      cat: string;
      q: string;
      cols: string;
      setter: React.Dispatch<React.SetStateAction<ComponentItem[]>>;
    }> = [
      { cat: "gpu", q: gpuSearch.trim(), cols: "id, name, category, price, benchmark_score", setter: setGpus },
      { cat: "cpu", q: cpuSearch.trim(), cols: "id, name, category, price, benchmark_score", setter: setCpus },
      { cat: "ram", q: ramSearch.trim(), cols: "id, name, category, price, capacity, speed, benchmark_score", setter: setRams },
      { cat: "storage", q: storageSearch.trim(), cols: "id, name, category, price, capacity, speed, form_factor, benchmark_score", setter: setStorages },
    ];

    const active = queries.filter((entry) => entry.q.length >= 2);
    if (active.length === 0) return;

    let cancelled = false;
    const timer = setTimeout(async () => {
      await Promise.all(
        active.map(async ({ cat, q, cols, setter }) => {
          const { data } = await supabase
            .from("components")
            .select(cols)
            .eq("category", cat)
            .eq("active", true)
            .ilike("name", `%${q}%`)
            .order("price", { ascending: false })
            .limit(80);
          if (cancelled || !data || data.length === 0) return;
          setter((prev) => {
            const seen = new Set(prev.map((p) => p.id));
            const additions = (data as unknown as ComponentItem[]).filter((d) => !seen.has(d.id));
            return additions.length > 0 ? [...prev, ...additions] : prev;
          });
        })
      );
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [gpuSearch, cpuSearch, ramSearch, storageSearch]);

  const selectedGpu = useMemo(
    () => gpus.find((g) => g.id === selectedGpuId) ?? gpus[0],
    [gpus, selectedGpuId]
  );
  const selectedCpu = useMemo(
    () => cpus.find((c) => c.id === selectedCpuId) ?? cpus[0],
    [cpus, selectedCpuId]
  );
  const selectedRam = useMemo(
    () => rams.find((r) => r.id === selectedRamId) ?? rams[0],
    [rams, selectedRamId]
  );
  const selectedStorage = useMemo(
    () => storages.find((s) => s.id === selectedStorageId) ?? storages[0],
    [storages, selectedStorageId]
  );

  // Compute realistic scores using DB benchmark_score or recognized model
  const gpuScore = useMemo(() => {
    if (!selectedGpu) return 85;
    if (selectedGpu.benchmark_score !== null && selectedGpu.benchmark_score !== undefined) {
      return selectedGpu.benchmark_score;
    }
    const nameLower = selectedGpu.name.toLowerCase();
    for (const [key, val] of Object.entries(KNOWN_GPU_BENCHMARKS)) {
      if (nameLower.includes(key)) return val.score;
    }
    return 70;
  }, [selectedGpu]);

  const cpuScore = useMemo(() => {
    if (!selectedCpu) return 85;
    if (selectedCpu.benchmark_score !== null && selectedCpu.benchmark_score !== undefined) {
      return selectedCpu.benchmark_score;
    }
    const nameLower = selectedCpu.name.toLowerCase();
    for (const [key, val] of Object.entries(KNOWN_CPU_BENCHMARKS)) {
      if (nameLower.includes(key)) return val.ipcScore;
    }
    return 75;
  }, [selectedCpu]);

  const ramAnalysis = useMemo(() => analyzeRam(selectedRam), [selectedRam]);
  const storageAnalysis = useMemo(() => analyzeStorage(selectedStorage), [selectedStorage]);

  // Compute calculated FPS including RAM & Storage memory constraints
  const results = useMemo(() => {
    const res = RESOLUTIONS.find((r) => r.key === resolutionKey) ?? RESOLUTIONS[0];
    const pre = PRESETS.find((p) => p.key === presetKey) ?? PRESETS[0];

    const gpuRatio = Math.max(0.2, gpuScore / 100);
    const cpuRatio = Math.max(0.3, cpuScore / 100);

    return GAMES.map((game) => {
      let effGpuWeight = game.gpuWeight;
      if (resolutionKey === "1080p") effGpuWeight *= 0.8;
      if (resolutionKey === "4k") effGpuWeight = Math.min(0.95, effGpuWeight * 1.3);

      const effCpuWeight = 1.0 - effGpuWeight;
      const scaling = gpuRatio * effGpuWeight + cpuRatio * effCpuWeight;

      const ramFactor = game.memHeavy || presetKey === "high"
        ? ramAnalysis.heavyAvgMultiplier
        : ramAnalysis.avgMultiplier;
      const storageFactor = game.streamHeavy
        ? storageAnalysis.streamAvgMultiplier
        : storageAnalysis.avgMultiplier;

      let fps = game.godTierFps * scaling * res.multiplier * pre.multiplier * ramFactor * storageFactor;
      fps = Math.round(Math.max(24, fps));

      const low1Factor = Math.min(1.06, 0.65 * ramAnalysis.low1Multiplier * storageAnalysis.low1Multiplier);
      const low1 = Math.round(Math.max(15, fps * low1Factor));

      return {
        ...game,
        fps,
        low1,
      };
    });
  }, [gpuScore, cpuScore, ramAnalysis, storageAnalysis, resolutionKey, presetKey]);

  const hasMemoryWarning = Boolean(ramAnalysis.warning || storageAnalysis.warning);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Header */}
      <section className="border-b border-zinc-900 bg-black px-6 py-7 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-1 text-xs font-bold uppercase tracking-[4px] text-red-500">
            Performance Engine
          </p>
          <h1 className="text-3xl font-black text-white sm:text-4xl">
            FPS <span className="text-red-500">Calculator</span>
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs sm:text-sm text-zinc-400">
            Select your GPU, CPU, RAM kit, and SSD/HDD storage from our live catalog to calculate
            realistic frame rates, 1% lows, and memory streaming constraints.
          </p>
        </div>
      </section>

      {/* Main 2-Column Section */}
      <section className="mx-auto max-w-7xl px-6 py-7 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls Column (5 Cols) */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <h2 className="text-base font-bold text-white border-b border-zinc-800 pb-3">
                Hardware Configuration
              </h2>

              <div className="mt-5 space-y-5">
                {loading && (
                  <div className="space-y-3 animate-pulse">
                    <div className="h-10 rounded-xl bg-zinc-800/80" />
                    <div className="h-10 rounded-xl bg-zinc-800/80" />
                    <div className="h-10 rounded-xl bg-zinc-800/80" />
                    <div className="h-10 rounded-xl bg-zinc-800/80" />
                  </div>
                )}

                {/* Graphics Card */}
                <SearchableHardwareField
                  label="Graphics Card (GPU)"
                  icon={<Tv className="h-3.5 w-3.5 text-red-500" />}
                  searchValue={gpuSearch}
                  onSearchChange={setGpuSearch}
                  searchPlaceholder="Search GPU (e.g. RTX 5090, RX 7800 XT)..."
                  items={gpus}
                  selectedItem={selectedGpu}
                  onSelectId={setSelectedGpuId}
                  specBadge={`Score ${gpuScore}`}
                />

                {/* Processor */}
                <SearchableHardwareField
                  label="Processor (CPU)"
                  icon={<Cpu className="h-3.5 w-3.5 text-red-500" />}
                  searchValue={cpuSearch}
                  onSearchChange={setCpuSearch}
                  searchPlaceholder="Search CPU (e.g. 9800X3D, 9950X3D2, i7-14700K)..."
                  items={cpus}
                  selectedItem={selectedCpu}
                  onSelectId={setSelectedCpuId}
                  specBadge={`Score ${cpuScore}`}
                />

                {/* Memory (RAM) */}
                <SearchableHardwareField
                  label="Memory (RAM)"
                  icon={<Sliders className="h-3.5 w-3.5 text-red-500" />}
                  searchValue={ramSearch}
                  onSearchChange={setRamSearch}
                  searchPlaceholder="Search RAM (e.g. 32GB, DDR5 6000, 16GB DDR4)..."
                  items={rams}
                  selectedItem={selectedRam}
                  onSelectId={setSelectedRamId}
                  specBadge={ramAnalysis.badgeText}
                />

                {/* Storage (SSD / HDD) */}
                <SearchableHardwareField
                  label="Storage (SSD / HDD)"
                  icon={<HardDrive className="h-3.5 w-3.5 text-red-500" />}
                  searchValue={storageSearch}
                  onSearchChange={setStorageSearch}
                  searchPlaceholder="Search storage (e.g. 990 Pro 2TB, NVMe, SATA, HDD)..."
                  items={storages}
                  selectedItem={selectedStorage}
                  onSelectId={setSelectedStorageId}
                  specBadge={storageAnalysis.badgeText}
                />

                {/* Resolution */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Resolution
                  </label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {RESOLUTIONS.map((r) => (
                      <button
                        key={r.key}
                        type="button"
                        onClick={() => setResolutionKey(r.key)}
                        className={`rounded-xl border py-2 text-center text-xs font-bold transition ${
                          resolutionKey === r.key
                            ? "border-red-600 bg-red-600/15 text-white"
                            : "border-zinc-800 bg-black text-zinc-400 hover:border-zinc-700 hover:text-white"
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preset */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Settings Preset
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {PRESETS.map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => setPresetKey(p.key)}
                        className={`rounded-xl border py-2 text-center text-xs font-bold transition ${
                          presetKey === p.key
                            ? "border-red-600 bg-red-600/15 text-white"
                            : "border-zinc-800 bg-black text-zinc-400 hover:border-zinc-700 hover:text-white"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Hardware & Memory Synergy Telemetry */}
            <div
              className={`rounded-2xl border p-5 text-xs ${
                hasMemoryWarning
                  ? "border-amber-500/40 bg-amber-950/15 text-zinc-300"
                  : "border-zinc-800 bg-zinc-900/40 text-zinc-400"
              }`}
            >
              <div className="flex items-center justify-between font-bold text-white mb-2">
                <span>Memory &amp; Storage Constraints</span>
                {hasMemoryWarning ? (
                  <span className="inline-flex items-center gap-1 text-amber-400">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Bottleneck Detected
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Optimal Frame Pacing
                  </span>
                )}
              </div>

              <div className="mb-2.5 grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-lg border border-zinc-800/80 bg-black/50 px-2.5 py-2">
                  <span className="block text-[10px] uppercase text-zinc-500">Memory Overhead</span>
                  <strong className={ramAnalysis.totalGb < 16 || ramAnalysis.isSingleChannel ? "text-amber-400" : "text-white"}>
                    {ramAnalysis.badgeText}
                  </strong>
                </div>
                <div className="rounded-lg border border-zinc-800/80 bg-black/50 px-2.5 py-2">
                  <span className="block text-[10px] uppercase text-zinc-500">Streaming / Loads</span>
                  <strong className={storageAnalysis.tier === "HDD" ? "text-amber-400" : "text-white"}>
                    {storageAnalysis.loadSpeedLabel}
                  </strong>
                </div>
              </div>

              {ramAnalysis.warning && (
                <p className="mt-1.5 text-[11px] font-medium text-amber-300">
                  • {ramAnalysis.warning}
                </p>
              )}
              {storageAnalysis.warning && (
                <p className="mt-1.5 text-[11px] font-medium text-amber-300">
                  • {storageAnalysis.warning}
                </p>
              )}
              {!hasMemoryWarning && (
                <p className="leading-relaxed">
                  Balanced {selectedGpu?.name || "GPU"}, {selectedCpu?.name || "CPU"}, {ramAnalysis.badgeText}, and {storageAnalysis.badgeText} with zero paging or asset-streaming stutter.
                </p>
              )}

              <Link
                href={`/pc-builder?${new URLSearchParams({
                  ...(selectedGpu?.id ? { gpu: String(selectedGpu.id) } : {}),
                  ...(selectedCpu?.id ? { cpu: String(selectedCpu.id) } : {}),
                  ...(selectedRam?.id ? { ram: String(selectedRam.id) } : {}),
                  ...(selectedStorage?.id ? { storage: String(selectedStorage.id) } : {}),
                }).toString()}`}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-2.5 px-4 text-xs font-bold text-white shadow-lg shadow-red-950/40 transition hover:bg-red-700"
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>Load These Parts in PC Builder</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Results Column (7 Cols) */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <h2 className="text-base font-bold text-white">Estimated Game Performance</h2>
                <span className="text-xs text-zinc-400 uppercase tracking-wider">
                  {resolutionKey.toUpperCase()} • {presetKey === "comp" ? "Competitive" : "High"} • {ramAnalysis.totalGb}GB {ramAnalysis.gen}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {results.map((r) => {
                  const maxDisplayFps = 1000;
                  const pct = Math.min(100, Math.round((r.fps / maxDisplayFps) * 100));

                  return (
                    <div
                      key={r.key}
                      className="rounded-xl border border-zinc-800/80 bg-black/60 p-4 transition hover:border-zinc-700"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">{r.label}</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-black text-red-500">{r.fps}</span>
                          <span className="text-[11px] font-bold text-zinc-400">FPS</span>
                        </div>
                      </div>

                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-red-600 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>
                          1% Low:{" "}
                          <strong className={hasMemoryWarning ? "text-amber-400" : "text-zinc-300"}>
                            {r.low1} FPS
                          </strong>
                        </span>
                        <span>
                          {r.fps >= 240
                            ? "Saturates 240Hz+"
                            : r.fps >= 144
                            ? "Smooth 144Hz"
                            : "60Hz Standard"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
