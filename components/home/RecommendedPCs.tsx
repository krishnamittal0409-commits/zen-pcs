// components/home/RecommendedPCs.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import {
  Sparkles,
  CheckCircle2,
  ShoppingCart,
  ArrowRight,
  Gamepad2,
  Video,
  Cpu,
  GraduationCap,
} from "lucide-react";

const supabase = createClient();

interface Recommendation {
  id: string;
  tabLabel: string;
  audience: string;
  pcName: string;
  price: number;
  image: string;
  badge: string;
  headline: string;
  plainEnglishSummary: string;
  highlights: string[];
  goodFor: string[];
}

const RECOMMENDATIONS: Recommendation[] = [
  {
    id: "starter",
    tabLabel: "First PC & 1080p Gaming",
    audience: "Students & Casual Gamers",
    pcName: "Zen Starter",
    price: 74999,
    image: "/images/pcs/zen-starter.png",
    badge: "Best Beginner Pick",
    headline: "Everything you need to start gaming & studying — zero setup hassle.",
    plainEnglishSummary:
      "You don't need to know anything about CPUs or GPUs. Just plug in your monitor and power cable — it runs Valorant, GTA V, Fortnite, and all college/office apps smoothly.",
    highlights: [
      "Plug & play out of the box (no assembly needed)",
      "Smooth 120+ FPS in esports & popular games",
      "Ships directly after confirmation + 3-Year Warranty",
    ],
    goodFor: ["Valorant & CS2", "GTA V & Fortnite", "College & Office"],
  },
  {
    id: "pro",
    tabLabel: "1440p Gaming & Streaming",
    audience: "Gamers & New Creators",
    pcName: "Zen Pro",
    price: 124999,
    image: "/images/pcs/zen-pro.png",
    badge: "Most Popular",
    headline: "The sweet-spot PC for smooth high-settings gaming & YouTube streaming.",
    plainEnglishSummary:
      "Our #1 pick if you want zero lag in modern AAA games (Cyberpunk, Elden Ring, Warzone) while recording or streaming on Twitch/YouTube at the same time.",
    highlights: [
      "Plays modern AAA games at high/ultra settings",
      "32GB memory handles gaming + Discord + OBS effortlessly",
      "Fast 2TB storage — holds 25+ large games easily",
    ],
    goodFor: ["AAA Gaming", "Live Streaming", "YouTube Editing"],
  },
  {
    id: "horizon",
    tabLabel: "4K Gaming & Video Editing",
    audience: "Pro Gamers & Video Editors",
    pcName: "Zen Horizon",
    price: 349999,
    image: "/images/pcs/zen-horizon.png",
    badge: "4K Powerhouse",
    headline: "Built for crisp 4K ultra gaming and fast 4K video rendering.",
    plainEnglishSummary:
      "Powered by next-gen RTX 5080 graphics so you can play on a 4K TV/monitor with ray tracing on, or export 4K Premiere Pro and DaVinci Resolve projects in minutes.",
    highlights: [
      "True 4K Ultra gaming with next-gen DLSS",
      "Breezes through 4K video timelines & color grading",
      "Pre-tested & shipped ready to power on",
    ],
    goodFor: ["4K Ultra Gaming", "Premiere / DaVinci", "Blender 3D"],
  },
  {
    id: "apex",
    tabLabel: "AI, 3D Studio & No-Limits",
    audience: "Studios, AI & Heavy 3D",
    pcName: "Zen Apex",
    price: 1499999,
    image: "/images/pcs/zen-apex.png",
    badge: "Ultimate Flagship",
    headline: "Maximum performance possible — for AI models, 3D studios & 8K work.",
    plainEnglishSummary:
      "If budget is secondary and you want the absolute fastest consumer hardware (RTX 5090 + 128GB RAM), this handles local LLMs, Unreal Engine 5, and 8K workflows effortlessly.",
    highlights: [
      "Flagship RTX 5090 GPU + 128GB DDR5 memory",
      "Built for local AI training, CAD & 3D rendering",
      "Includes 3-Year Zen PCs Warranty & 3 Free Services",
    ],
    goodFor: ["Local AI / LLMs", "Unreal Engine 5", "8K Production"],
  },
];

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function getTabIcon(id: string) {
  switch (id) {
    case "starter":
      return GraduationCap;
    case "pro":
      return Gamepad2;
    case "horizon":
      return Video;
    default:
      return Cpu;
  }
}

export default function RecommendedPCs() {
  const { user, signInWithGoogle } = useAuth();
  const [selectedId, setSelectedId] = useState<string>("starter");
  const [adding, setAdding] = useState(false);
  const [addedMsg, setAddedMsg] = useState<string | null>(null);

  const active = RECOMMENDATIONS.find((r) => r.id === selectedId) ?? RECOMMENDATIONS[0];

  async function handleQuickAdd() {
    if (!user) {
      signInWithGoogle();
      return;
    }

    setAdding(true);
    setAddedMsg(null);

    const { error } = await supabase.from("cart_items").insert({
      user_id: user.id,
      name: active.pcName,
      price: active.price,
      quantity: 1,
    });

    setAdding(false);

    if (error) {
      alert("Could not add to cart: " + error.message);
      return;
    }

    setAddedMsg(`${active.pcName} added to your cart!`);
    setTimeout(() => setAddedMsg(null), 3500);
  }

  return (
    <section className="border-t border-zinc-900 bg-zinc-950/60 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-red-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Beginner-Friendly Guide</span>
            </div>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Not Sure What to Buy?{" "}
              <span className="text-red-500">Pick by Use Case</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Zero hardware knowledge needed. Tell us what you want to use your PC for, and we&apos;ll match you with a pre-built, ready-to-ship system.
            </p>
          </div>

          <Link
            href="/ready-pcs"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-500 hover:text-red-400"
          >
            <span>Compare All Ready PCs</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Use-Case Selector Tabs */}
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RECOMMENDATIONS.map((rec) => {
            const Icon = getTabIcon(rec.id);
            const isSelected = rec.id === active.id;

            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => setSelectedId(rec.id)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? "border-red-600 bg-red-600/10 shadow-lg shadow-red-950/20"
                    : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    isSelected
                      ? "border-red-500/40 bg-red-600 text-white"
                      : "border-zinc-800 bg-zinc-950 text-zinc-400"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block truncate text-xs font-bold text-white">
                    {rec.tabLabel}
                  </span>
                  <span className="block truncate text-[11px] text-zinc-400">
                    {rec.pcName} • {formatPrice(rec.price)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Recommendation Spotlight Card */}
        <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 shadow-2xl">
          <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            {/* Left: PC Image */}
            <div className="relative flex h-64 items-center justify-center rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 sm:h-72 lg:col-span-5">
              <span className="absolute top-4 left-4 rounded-full border border-red-500/30 bg-red-600/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-red-400">
                {active.badge}
              </span>
              <Image
                src={active.image}
                alt={active.pcName}
                width={260}
                height={260}
                className="h-full w-auto object-contain"
              />
            </div>

            {/* Right: Plain-English Breakdown */}
            <div className="space-y-5 lg:col-span-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Recommended For: {active.audience}
                </span>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl font-black text-white sm:text-3xl">
                    {active.pcName}
                  </h3>
                  <span className="text-2xl font-black text-red-500">
                    {formatPrice(active.price)}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-zinc-200">
                  {active.headline}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {active.plainEnglishSummary}
                </p>
              </div>

              {/* Plain-English Highlights */}
              <div className="space-y-2 border-y border-zinc-800/80 py-4">
                {active.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Good For Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  Great for:
                </span>
                {active.goodFor.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  disabled={adding}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-red-950/40 transition hover:bg-red-700 disabled:opacity-60"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>
                    {adding
                      ? "Adding to Cart..."
                      : user
                      ? `Buy ${active.pcName} (${formatPrice(active.price)})`
                      : `Sign In & Buy ${active.pcName}`}
                  </span>
                </button>

                <Link
                  href="/ready-pcs"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-3 text-xs font-bold text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                >
                  <span>View Specs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {addedMsg && (
                  <Link
                    href="/cart"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-900/40"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{addedMsg} View Cart →</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
