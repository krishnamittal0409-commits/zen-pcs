// components/home/FeaturedPCs.tsx
"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

interface ReadyPC {
  id: number;
  name: string;
  price: number;
  badge: string | null;
  image: string | null;
  specs: string[];
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function normalizeImagePath(path: string | null): string {
  if (!path) return "/images/zen-pc.png";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const withForward = path.replace(/\\/g, "/");
  return withForward.startsWith("/") ? withForward : `/${withForward}`;
}

export default function FeaturedPCs() {
  const [pcs, setPcs] = useState<ReadyPC[]>([]);
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchPCs() {
      try {
        const { data, error } = await supabase
          .from("ready_pcs")
          .select("id, name, price, badge, image, specs")
          .eq("active", true)
          .order("price", { ascending: true });

        if (error) {
          console.error("Failed to fetch ready PCs from Supabase:", error);
        } else {
          setPcs((data ?? []) as ReadyPC[]);
        }
      } catch (err) {
        console.error("Failed to fetch ready PCs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPCs();
  }, []);

  const checkScrollState = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    // Calculate approximate active card index for indicator dots
    const cardWidth = 340 + 24; // card width + gap
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(index, pcs.length - 1)));
  }, [pcs.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScrollState();
    el.addEventListener("scroll", checkScrollState, { passive: true });
    window.addEventListener("resize", checkScrollState);
    return () => {
      el.removeEventListener("scroll", checkScrollState);
      window.removeEventListener("resize", checkScrollState);
    };
  }, [pcs, checkScrollState]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = 360; // Card width + gap
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    scrollRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const cardWidth = 340 + 24;
    scrollRef.current.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.08)_0%,transparent_70%)]" />

      <div className="mx-auto max-w-7xl">
        {/* Header with Title and Scroll Arrows */}
        <div className="mb-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
              <p className="text-xs font-bold uppercase tracking-[4px] text-red-500">
                Featured Systems
              </p>
            </div>
            <h2 className="text-2xl font-black text-white sm:text-4xl tracking-tight">
              Ready-To-Ship <span className="text-red-500">Rigs</span>
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Cleanroom-assembled, 48-hour thermal stress-tested, and covered by Zen PCs 3-Year Warranty.
            </p>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            {/* Carousel Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                aria-label="Scroll left"
                className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border transition ${
                  canScrollLeft
                    ? "border-zinc-700 bg-zinc-900 text-white hover:border-red-500 hover:bg-zinc-800"
                    : "border-zinc-800/60 bg-zinc-900/30 text-zinc-600 cursor-not-allowed"
                }`}
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                aria-label="Scroll right"
                className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border transition ${
                  canScrollRight
                    ? "border-zinc-700 bg-zinc-900 text-white hover:border-red-500 hover:bg-zinc-800"
                    : "border-zinc-800/60 bg-zinc-900/30 text-zinc-600 cursor-not-allowed"
                }`}
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>

            <div className="h-6 w-px bg-zinc-800 hidden sm:block" />

            <Link
              href="/ready-pcs"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
            >
              <span>View All ({pcs.length})</span>
              <ArrowRight className="h-3.5 w-3.5 text-red-500" />
            </Link>
          </div>
        </div>

        {/* Smooth Horizontal Carousel Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-2 scrollbar-none"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-96 w-[320px] shrink-0 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50 sm:w-[340px]"
              />
            ))
          ) : pcs.map((pc, idx) => (
            <div
              key={`${pc.id}-${pc.name}`}
              className="group relative flex w-[220px] sm:w-[275px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-3.5 sm:p-4 transition-all duration-300 hover:border-red-500/50 hover:bg-zinc-900/80 hover:shadow-xl hover:shadow-red-950/20"
            >
              <div>
                {/* Image Showcase */}
                <div className="relative mb-2.5 sm:mb-3.5 flex h-28 sm:h-36 items-center justify-center overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950 transition-all group-hover:border-zinc-700">
                  {pc.badge && (
                    <span className="absolute right-2.5 top-2.5 z-10 rounded-md bg-red-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-md shadow-red-950/50">
                      {pc.badge}
                    </span>
                  )}
                  <div className="relative h-32 w-32 transition-transform duration-500 group-hover:scale-105">
                    <SafeImage
                      src={normalizeImagePath(pc.image)}
                      alt={pc.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 220px"
                      className="object-contain p-1.5"
                    />
                  </div>
                </div>

                {/* PC Info */}
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                    {pc.name}
                  </h3>
                  <span className="text-[10px] font-mono uppercase text-zinc-500">
                    Tier 0{idx + 1}
                  </span>
                </div>

                <p className="mt-0.5 text-xl font-black text-red-500">
                  {formatPrice(pc.price)}
                </p>

                {/* Specs List */}
                <ul className="mt-3 space-y-1 border-t border-zinc-800/80 pt-2.5 text-xs text-zinc-300">
                  {pc.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-1.5 truncate text-zinc-400 text-[11px]">
                      <span className="h-1 w-1 rounded-full bg-red-500/60 shrink-0" />
                      <span className="truncate">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-4 border-t border-zinc-800/60 pt-3">
                <Link
                  href="/ready-pcs"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-2.5 text-center text-xs font-bold text-white shadow-md shadow-red-950/40 transition hover:bg-red-500 active:scale-95"
                >
                  <span>Configure & Order</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Pagination / Indicator Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {pcs.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => scrollToIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                dotIdx === activeIndex
                  ? "w-8 bg-red-500"
                  : "w-2 bg-zinc-800 hover:bg-zinc-700"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
