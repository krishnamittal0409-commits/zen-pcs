// app/search/page.tsx
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import { addOrIncrementCartItem } from "@/lib/cart";
import SignInPromptModal from "@/components/ui/SignInPromptModal";
import PriceTag from "@/components/ui/PriceTag";
import { resolveComponentWarranty } from "@/lib/component-warranty";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const supabase = createClient();

interface SearchResultItem {
  id: number;
  name: string;
  category: string;
  price: number;
  mrp?: number | null;
  stock?: number;
  type: "component" | "ready_pc";
  specs?: string[];
  warranty?: string;
}

const CATEGORY_TABS = [
  { key: "all", label: "All Hardware" },
  { key: "ready_pc", label: "Ready Systems" },
  { key: "gpu", label: "Graphics Cards" },
  { key: "cpu", label: "Processors" },
  { key: "motherboard", label: "Motherboards" },
  { key: "ram", label: "Memory (RAM)" },
  { key: "storage", label: "Storage" },
  { key: "psu", label: "Power Supplies" },
  { key: "cooling", label: "Cooling" },
  { key: "thermal_paste", label: "Thermal Paste" },
  { key: "case", label: "Cases" },
];

export default function SearchPage() {
  const { user, signInWithGoogle } = useAuth();
  const { showToast } = useFeedback();
  const [showSignInPrompt, setShowSignInPrompt] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"relevance" | "price-asc" | "price-desc">("relevance");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [limit, setLimit] = useState(48);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const combined: SearchResultItem[] = [];
        let compCount = 0;
        const q = query.trim();

        // Fetch matching Ready PCs
        if (selectedCategory === "all" || selectedCategory === "ready_pc") {
          let pcQuery = supabase
            .from("ready_pcs")
            .select("*")
            .eq("active", true);
          if (q) {
            pcQuery = pcQuery.ilike("name", `%${q}%`);
          }
          const { data: pcData } = await pcQuery;
          if (pcData) {
            for (const p of pcData) {
              combined.push({
                id: p.id,
                name: p.name,
                category: "ready_pc",
                price: p.price,
                mrp: p.mrp ?? null,
                type: "ready_pc",
                specs: p.specs,
                warranty: "3-Year On-Site System Warranty (3 Free Services)",
              });
            }
          }
        }

        // Fetch matching Components server-side (scalable to 32k+ parts)
        if (selectedCategory !== "ready_pc") {
          let compQuery = supabase
            .from("components")
            .select("*", { count: "exact" })
            .eq("active", true);

          if (selectedCategory !== "all") {
            compQuery = compQuery.eq("category", selectedCategory);
          }
          if (q) {
            compQuery = compQuery.or(`name.ilike.%${q}%,brand.ilike.%${q}%,chipset.ilike.%${q}%`);
          }
          if (sortBy === "price-asc") {
            compQuery = compQuery.order("price", { ascending: true });
          } else if (sortBy === "price-desc") {
            compQuery = compQuery.order("price", { ascending: false });
          } else {
            compQuery = compQuery
              .order("benchmark_score", { ascending: false, nullsFirst: false })
              .order("price", { ascending: true });
          }

          compQuery = compQuery.range(0, limit - 1);

          const { data: compData, count } = await compQuery;
          compCount = count ?? (compData?.length ?? 0);
          if (compData) {
            for (const c of compData) {
              combined.push({
                id: c.id,
                name: c.name,
                category: c.category,
                price: c.price,
                mrp: c.mrp ?? null,
                stock: c.stock ?? 10,
                type: "component",
                warranty: (c as { warranty?: string | null }).warranty || resolveComponentWarranty(c),
              });
            }
          }
        }

        if (sortBy === "price-asc") {
          combined.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-desc") {
          combined.sort((a, b) => b.price - a.price);
        }

        if (!cancelled) {
          setResults(combined);
          setTotalMatches(
            selectedCategory === "ready_pc"
              ? combined.length
              : compCount + combined.filter((i) => i.type === "ready_pc").length
          );
        }
      } catch (err) {
        console.error("Failed loading search catalog:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, query.trim() ? 180 : 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, selectedCategory, sortBy, limit]);

  async function handleAddToCart(item: SearchResultItem) {
    if (!user) {
      setShowSignInPrompt(true);
      return;
    }

    const availableStock = item.stock ?? 1;
    if (availableStock <= 0) {
      setToastMessage(`${item.name} is currently out of stock.`);
      setTimeout(() => setToastMessage(null), 3500);
      return;
    }

    const { ok, capped, error } = await addOrIncrementCartItem(supabase, {
      userId: user.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      maxStock: availableStock,
    });

    if (!ok) {
      if (capped && error) {
        setToastMessage(error);
        setTimeout(() => setToastMessage(null), 3500);
      } else {
        showToast("Could not add to cart: " + (error || "Unknown error"), "error");
      }
      return;
    }

    if (typeof window !== "undefined") window.dispatchEvent(new Event("zen-cart-updated"));
    setToastMessage(`${item.name} added to cart!`);
    setTimeout(() => setToastMessage(null), 3500);
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* Cyberpunk Header with Live Search Input */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-zinc-950 via-black to-black py-7">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.14)_0%,transparent_70%)]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-red-400">
              <Sparkles className="h-3.5 w-3.5 text-red-500" />
              Live Hardware Inventory Catalog
            </div>

            <h1 className="mt-2.5 text-3xl font-black text-white sm:text-4xl">
              Search <span className="text-red-500">Components & Systems</span>
            </h1>

            <p className="mt-3 text-sm text-zinc-400 sm:text-base">
              Find processors, RTX 50-Series GPUs, DDR5 memory, PCIe Gen5 NVMe storage,
              and pre-configured gaming battlestations.
            </p>

            {/* Big Search Bar */}
            <div className="relative mt-8">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search RTX 5090, Ryzen 9800X3D, DDR5, Lian Li, Ready PCs..."
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/90 py-4 pl-14 pr-12 text-sm font-medium text-white shadow-2xl backdrop-blur-xl transition placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-zinc-800 p-1 text-xs text-zinc-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Chips Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-6">
            <div className="flex flex-wrap gap-2">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                    selectedCategory === tab.key
                      ? "bg-red-600 text-white shadow-md shadow-red-950/40"
                      : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-zinc-400">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "relevance" | "price-asc" | "price-desc")}
                className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white focus:border-red-500 focus:outline-none"
              >
                <option value="relevance">Default Catalog</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-6 flex items-center justify-between text-xs text-zinc-400">
          <span>
            Showing <strong className="text-white">{results.length}</strong> of{" "}
            <strong className="text-white">{totalMatches}</strong> matches
            {query && <span> for &ldquo;{query}&rdquo;</span>}
          </span>
          <span>Verified In-Stock at Delhi NCR Assembly Hub</span>
        </div>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50"
              />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-12 text-center">
            <h3 className="text-lg font-bold text-white">No components matched your search</h3>
            <p className="mt-2 text-xs text-zinc-400">
              Try searching for &quot;5090&quot;, &quot;9070 XT&quot;, &quot;Ryzen&quot;, &quot;DDR5&quot;, or clear your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
                setLimit(48);
              }}
              className="mt-6 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-zinc-900/80 via-zinc-950 to-black p-6 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-red-500/80 hover:shadow-red-950/20"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-400">
                      {item.type === "ready_pc" ? "Pre-Built PC" : item.category.toUpperCase()}
                    </span>
                    {item.type === "ready_pc" ? (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Built to Order
                      </span>
                    ) : (item.stock ?? 1) > 5 ? (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        In Stock ({item.stock})
                      </span>
                    ) : (item.stock ?? 1) > 0 ? (
                      <span className="flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                        Only {item.stock} left
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 rounded-md border border-red-500/30 bg-red-500/10 px-1.5 py-0.5 text-[10px] font-bold text-red-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                        Out of Stock
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white group-hover:text-red-400 transition-colors">
                    {item.name}
                  </h3>

                  {item.specs && (
                    <ul className="mt-3 space-y-1 text-xs text-zinc-400">
                      {item.specs.slice(0, 3).map((s, i) => (
                        <li key={i} className="truncate">✓ {s}</li>
                      ))}
                    </ul>
                  )}

                  {item.warranty && (
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-400">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{item.warranty}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-zinc-800/60 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <PriceTag
                      price={item.price}
                      mrp={item.mrp}
                      priceClassName="text-2xl font-black text-red-500"
                    />
                    <span className="text-[10px] text-zinc-400 shrink-0">Incl. Taxes</span>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    {item.type === "ready_pc" ? (
                      <Link
                        href="/ready-pcs"
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white transition hover:bg-red-700"
                      >
                        <span>View System</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled={(item.stock ?? 1) <= 0}
                        onClick={() => handleAddToCart(item)}
                        className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                          (item.stock ?? 1) <= 0
                            ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                            : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>{(item.stock ?? 1) <= 0 ? "Out of Stock" : "Add To Cart"}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {results.length < totalMatches && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 48)}
                className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2 text-xs font-bold text-white transition hover:border-red-500 hover:bg-zinc-800"
              >
                Load 48 More ({totalMatches - results.length} remaining)
              </button>
            </div>
          )}
          </>
        )}
      </section>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 rounded-2xl border border-emerald-500/40 bg-zinc-950/95 p-4 shadow-2xl transition-all duration-300">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          <div>
            <h4 className="text-xs font-bold text-white">{toastMessage}</h4>
            <p className="text-[11px] text-zinc-400">Ready in cart for checkout.</p>
          </div>
          <Link
            href="/cart"
            className="ml-2 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
          >
            View Cart
          </Link>
        </div>
      )}

      <SignInPromptModal
        open={showSignInPrompt}
        onClose={() => setShowSignInPrompt(false)}
        onSignIn={signInWithGoogle}
        title="Sign in to add to cart"
        description="Sign in with your Google account to save items to your cart."
      />

      <Footer />
    </main>
  );
}
