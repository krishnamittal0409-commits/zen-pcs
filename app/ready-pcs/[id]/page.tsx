// app/ready-pcs/[id]/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SafeImage from "@/components/ui/SafeImage";
import PriceTag from "@/components/ui/PriceTag";
import SignInPromptModal from "@/components/ui/SignInPromptModal";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import { addOrIncrementCartItem } from "@/lib/cart";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  HardDrive,
  Layers,
  ShieldCheck,
  ShoppingCart,
  Sliders,
  Sparkles,
  Truck,
  Tv,
  Wind,
  Zap,
} from "lucide-react";

const supabase = createClient();

interface ReadyPC {
  id: number;
  name: string;
  price: number;
  mrp?: number | null;
  badge: string | null;
  image: string | null;
  specs: string[];
}

interface SpecRow {
  key: string;
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  isInferred?: boolean;
}

function normalizeImagePath(path: string | null): string {
  if (!path) return "/images/zen-pc.png";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const withForward = path.replace(/\\/g, "/");
  return withForward.startsWith("/") ? withForward : `/${withForward}`;
}

/** Tier-matched fallback hardware details when ready_pcs.specs only lists summary highlights. */
const TIER_SPEC_DEFAULTS: Record<string, Partial<Record<string, string>>> = {
  "zen starter": {
    cpu: "AMD Ryzen 5 7600 (6 Cores, 12 Threads, up to 5.1GHz, AM5)",
    gpu: "NVIDIA GeForce RTX 4060 8GB GDDR6",
    motherboard: "B650M Micro-ATX DDR5 Motherboard (PCIe 4.0, Wi-Fi, 2x M.2)",
    ram: "16GB DDR5 5600MHz Dual-Channel Kit",
    storage: "1TB PCIe 4.0 NVMe M.2 SSD (Up to 5,000 MB/s)",
    psu: "650W 80+ Bronze Certified Power Supply",
    cooling: "High-Airflow Tower Air Cooler + 3x 120mm ARGB Intake Fans",
    case: "Tempered Glass High-Airflow Mid-Tower Chassis",
  },
  "zen pro": {
    cpu: "AMD Ryzen 7 7700X / Intel Core i7-14700K Class Processor",
    gpu: "NVIDIA GeForce RTX 4070 Super / 4070 Ti Super 12GB–16GB",
    motherboard: "B650 / Z790 ATX DDR5 Motherboard (Wi-Fi 6E, Dual M.2 Heatsinks)",
    ram: "32GB (2x16GB) DDR5 6000MHz CL30",
    storage: "2TB PCIe 4.0 NVMe M.2 SSD (7,000+ MB/s)",
    psu: "750W–850W 80+ Gold ATX 3.0 PCIe 5.0 Modular PSU",
    cooling: "240mm Liquid AIO Cooler + High-Static-Pressure Fans",
    case: "ATX Airflow Mesh Tempered Glass Mid-Tower",
  },
  "zen ultra": {
    cpu: "AMD Ryzen 7 9800X3D / Ryzen 9 7950X3D Flagship Processor",
    gpu: "NVIDIA GeForce RTX 4090 24GB GDDR6X Flagship GPU",
    motherboard: "X670E / X870E ATX Enthusiast Motherboard (PCIe 5.0, Wi-Fi 7)",
    ram: "64GB (2x32GB) DDR5 6000MHz CL30 Low-Latency",
    storage: "2TB + 2TB (4TB Total) Gen4/Gen5 NVMe M.2 SSDs",
    psu: "1000W 80+ Gold ATX 3.0 Fully Modular Power Supply",
    cooling: "360mm Flagship Liquid AIO Cooler + PWM Airflow Array",
    case: "Dual-Chamber Panoramic / Full-Airflow ATX Chassis",
  },
  "zen apex": {
    cpu: "AMD Ryzen 9 9950X3D / Flagship Workstation Processor (₹70k Class)",
    gpu: "Flagship RTX 5090 / Workstation-Class Extreme GPU (₹13L Class)",
    motherboard: "Flagship X870E / TRX50 Extreme Motherboard (₹70k Class, PCIe 5.0, 10G LAN)",
    ram: "192GB–256GB High-Density DDR5 ECC/EXPO Kit (₹3L Class)",
    storage: "8TB+ Enterprise PCIe 5.0 / Gen4 NVMe RAID Array (₹2L Class)",
    psu: "1600W 80+ Titanium ATX 3.1 Fully Modular Power Supply",
    cooling: "360mm–420mm Flagship Liquid AIO + Full Noctua/Lian-Li Fan Array",
    case: "Flagship Full-Tower / Showcase Aluminum & Tempered Glass Chassis",
  },
};

function parseReadyPcSpecs(pc: ReadyPC): SpecRow[] {
  const raw = Array.isArray(pc.specs) ? pc.specs : [];
  const lowerName = pc.name.toLowerCase().trim();
  const tierDefaults =
    Object.entries(TIER_SPEC_DEFAULTS).find(([k]) => lowerName.includes(k))?.[1] ?? {};

  const buckets: Record<string, string | undefined> = {};
  const unmatched: string[] = [];

  for (const line of raw) {
    const s = line.trim();
    const l = s.toLowerCase();
    if (!s) continue;

    const cleanVal = s.replace(/^(cpu|gpu|motherboard|mobo|ram|memory|storage|ssd|psu|cooling|cooler|case|cabinet)\s*:\s*/i, "").trim();

    if (!buckets.gpu && /(^gpu:|rtx|gtx|radeon|rx\s*\d|geforce|arc\s*[ab]|vram|quadro|pro\s*w)/.test(l)) {
      buckets.gpu = cleanVal;
    } else if (!buckets.cpu && /(^cpu:|ryzen|intel|core\s*i\d|core\s*ultra|threadripper|xeon|cores)/.test(l)) {
      buckets.cpu = cleanVal;
    } else if (!buckets.motherboard && /(^motherboard:|^mobo:|motherboard|mobo|b650|b550|x670|x870|z790|z890|b760|trx50|am5|am4|lga)/.test(l)) {
      buckets.motherboard = cleanVal;
    } else if (!buckets.ram && /(^ram:|^memory:|ram|ddr4|ddr5|memory|mhz|cl\d{2})/.test(l)) {
      buckets.ram = cleanVal;
    } else if (!buckets.storage && /(^storage:|^ssd:|ssd|nvme|hdd|storage|gen4|gen5|m\.2|\btb\b)/.test(l)) {
      buckets.storage = cleanVal;
    } else if (!buckets.psu && /(^psu:|psu|power supply|watt|\bw\b|80\+|gold|platinum|titanium|bronze|atx 3)/.test(l)) {
      buckets.psu = cleanVal;
    } else if (!buckets.cooling && /(^cooling:|^cooler:|aio|cooler|liquid|fan|360mm|240mm|noctua|thermal)/.test(l)) {
      buckets.cooling = cleanVal;
    } else if (!buckets.case && /(^case:|^cabinet:|case|cabinet|chassis|tower|o11|flow|mesh|glass)/.test(l)) {
      buckets.case = cleanVal;
    } else {
      unmatched.push(s);
    }
  }

  const slotMeta: Array<{
    key: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    fallback: string;
  }> = [
    {
      key: "cpu",
      label: "Processor (CPU)",
      icon: Cpu,
      fallback: tierDefaults.cpu || "High-Performance Multi-Core Desktop Processor",
    },
    {
      key: "gpu",
      label: "Graphics Card (GPU)",
      icon: Tv,
      fallback: tierDefaults.gpu || "Dedicated PCIe Gaming & Creator Graphics Card",
    },
    {
      key: "motherboard",
      label: "Motherboard",
      icon: Layers,
      fallback: tierDefaults.motherboard || "Matched VRM ATX/mATX DDR5 Motherboard with PCIe 4.0/5.0 & Wi-Fi",
    },
    {
      key: "ram",
      label: "Memory (RAM)",
      icon: Sliders,
      fallback: tierDefaults.ram || "Dual-Channel High-Speed DDR5 Memory Kit",
    },
    {
      key: "storage",
      label: "Storage (SSD / NVMe)",
      icon: HardDrive,
      fallback: tierDefaults.storage || "High-Speed PCIe NVMe M.2 Solid State Drive",
    },
    {
      key: "psu",
      label: "Power Supply (PSU)",
      icon: Zap,
      fallback: tierDefaults.psu || "80+ Gold Certified High-Efficiency Power Supply",
    },
    {
      key: "cooling",
      label: "Cooling & Fans",
      icon: Wind,
      fallback: tierDefaults.cooling || "Performance Liquid AIO / Tower Cooler & High-Airflow PWM Fans",
    },
    {
      key: "case",
      label: "Cabinet & Airflow",
      icon: Box,
      fallback: tierDefaults.case || "Tempered Glass High-Airflow PC Chassis with Dust Filters",
    },
  ];

  const rows: SpecRow[] = slotMeta.map((slot) => ({
    key: slot.key,
    label: slot.label,
    value: buckets[slot.key] ?? slot.fallback,
    icon: slot.icon,
    isInferred: !buckets[slot.key],
  }));

  unmatched.forEach((extra, idx) => {
    rows.push({
      key: `extra-${idx}`,
      label: "Additional Spec",
      value: extra,
      icon: Sparkles,
      isInferred: false,
    });
  });

  return rows;
}

export default function ReadyPcDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, signInWithGoogle } = useAuth();
  const { showToast } = useFeedback();

  const [pc, setPc] = useState<ReadyPC | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [showSignInPrompt, setShowSignInPrompt] = useState(false);

  const pcId = Number(params?.id);

  useEffect(() => {
    if (!pcId || Number.isNaN(pcId)) {
      Promise.resolve().then(() => {
        setError("Invalid PC ID.");
        setLoading(false);
      });
      return;
    }

    let cancelled = false;
    async function loadPc() {
      setLoading(true);
      setError(null);
      const { data, error: dbErr } = await supabase
        .from("ready_pcs")
        .select("*")
        .eq("id", pcId)
        .maybeSingle();

      if (cancelled) return;

      if (dbErr || !data) {
        setError(dbErr?.message || "This Ready PC could not be found.");
        setPc(null);
      } else {
        setPc(data as ReadyPC);
      }
      setLoading(false);
    }

    void loadPc();
    return () => {
      cancelled = true;
    };
  }, [pcId]);

  const specRows = useMemo(() => (pc ? parseReadyPcSpecs(pc) : []), [pc]);

  async function handleCartAction(goToCheckout: boolean) {
    if (!pc) return;
    if (!user) {
      setShowSignInPrompt(true);
      return;
    }

    setAdding(true);
    try {
      const { ok, error: cartErr } = await addOrIncrementCartItem(supabase, {
        userId: user.id,
        name: pc.name,
        price: pc.price,
        image: pc.image,
        quantity: 1,
      });
      if (!ok) {
        showToast("Couldn't add to cart: " + (cartErr || "Unknown error"), "error");
        return;
      }
      if (typeof window !== "undefined") window.dispatchEvent(new Event("zen-cart-updated"));
      if (goToCheckout) {
        router.push("/checkout");
      } else {
        showToast(`${pc.name} added to cart!`, "success");
      }
    } finally {
      setAdding(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/ready-pcs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Ready PCs
        </Link>

        {loading ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-12 animate-pulse">
            <div className="h-96 rounded-3xl bg-zinc-900/70 lg:col-span-5" />
            <div className="h-96 rounded-3xl bg-zinc-900/70 lg:col-span-7" />
          </div>
        ) : error || !pc ? (
          <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-12 text-center">
            <h1 className="text-xl font-bold text-white">System Not Found</h1>
            <p className="mt-2 text-xs text-zinc-400">{error || "Unable to load Ready PC."}</p>
            <Link
              href="/ready-pcs"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700"
            >
              Browse Ready PCs
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {/* Hero Product Summary */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left 5 Cols: Showcase Image */}
              <div className="lg:col-span-5">
                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
                  {pc.badge && (
                    <span className="absolute right-4 top-4 z-10 rounded-full bg-red-600 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-lg">
                      {pc.badge}
                    </span>
                  )}
                  <div className="relative h-full w-full">
                    <SafeImage
                      src={normalizeImagePath(pc.image)}
                      alt={pc.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-contain p-4"
                    />
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: Title, Pricing, Highlights & Actions */}
              <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 sm:p-8 space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Zen PCs Certified Pre-Built System</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-black text-white">{pc.name}</h1>

                  <div>
                    <PriceTag
                      price={pc.price}
                      mrp={pc.mrp}
                      priceClassName="text-2xl sm:text-3xl font-black text-white"
                    />
                    <p className="mt-1 text-xs text-zinc-400">
                      Inclusive of 18% GST • Official Tax Invoice &amp; Serialized Part Registration
                    </p>
                  </div>

                  {pc.price >= 200000 && (
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-3 text-xs text-emerald-300">
                      <strong>0%-Fee High-Ticket Settlement Available:</strong> Supports NEFT / RTGS / IMPS Bank Transfer or Zero-Fee UPI at Checkout (no card surcharge).
                    </div>
                  )}

                  {/* Quick Highlight Pills */}
                  {pc.specs && pc.specs.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {pc.specs.map((s, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Warranty & Verification Badges */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-2">
                    <div className="rounded-xl border border-zinc-800/80 bg-black/50 p-3 text-xs">
                      <ShieldCheck className="h-4 w-4 text-emerald-400 mb-1" />
                      <strong className="block text-white">3-Year System Warranty</strong>
                      <span className="text-[11px] text-zinc-400">3 free annual thermal services</span>
                    </div>
                    <div className="rounded-xl border border-zinc-800/80 bg-black/50 p-3 text-xs">
                      <CheckCircle2 className="h-4 w-4 text-red-400 mb-1" />
                      <strong className="block text-white">48h Stress Tested</strong>
                      <span className="text-[11px] text-zinc-400">BIOS tuned &amp; cleanroom wired</span>
                    </div>
                    <div className="rounded-xl border border-zinc-800/80 bg-black/50 p-3 text-xs">
                      <Truck className="h-4 w-4 text-amber-400 mb-1" />
                      <strong className="block text-white">Insured Dispatch</strong>
                      <span className="text-[11px] text-zinc-400">Foam-packed pan-India delivery</span>
                    </div>
                  </div>
                </div>

                {/* Buy / Cart CTAs */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2 border-t border-zinc-800/80">
                  <button
                    type="button"
                    disabled={adding}
                    onClick={() => handleCartAction(false)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 py-3 text-xs sm:text-sm font-bold text-white transition hover:border-zinc-500 hover:bg-zinc-800 disabled:opacity-50"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>{adding ? "Adding..." : "Add to Cart"}</span>
                  </button>
                  <button
                    type="button"
                    disabled={adding}
                    onClick={() => handleCartAction(true)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-red-950/40 transition hover:bg-red-700 disabled:opacity-50"
                  >
                    <span>Buy Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Full Hardware Specifications Sheet */}
            <section className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[3px] text-red-500">
                    Complete Component Breakdown
                  </span>
                  <h2 className="mt-1 text-xl sm:text-2xl font-black text-white">
                    Full System Specifications
                  </h2>
                </div>
                <span className="text-xs text-zinc-400">
                  Every component individually tested &amp; serialized
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {specRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.key}
                      className="flex items-start gap-3.5 rounded-2xl border border-zinc-800/80 bg-black/50 p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-red-600/10 text-red-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          {row.label}
                        </span>
                        <p className="mt-0.5 text-sm font-bold text-white leading-snug">
                          {row.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </div>

      <SignInPromptModal
        open={showSignInPrompt}
        onClose={() => setShowSignInPrompt(false)}
        onSignIn={signInWithGoogle}
        title="Sign in to continue"
        description="Sign in with your Google account to add this system to your cart."
      />

      <Footer />
    </main>
  );
}
