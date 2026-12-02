// app/ready-pcs/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SafeImage from "@/components/ui/SafeImage";
import ErrorFallbackBanner from "@/components/ui/ErrorFallbackBanner";
import PriceTag from "@/components/ui/PriceTag";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import { addOrIncrementCartItem } from "@/lib/cart";
import SignInPromptModal from "@/components/ui/SignInPromptModal";
import { ArrowRight, ShieldCheck, ShoppingCart } from "lucide-react";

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

function normalizeImagePath(path: string | null): string {
  if (!path) return "/images/zen-pc.png";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const withForward = path.replace(/\\/g, "/");
  return withForward.startsWith("/") ? withForward : `/${withForward}`;
}

export default function ReadyPCsPage() {
  const { user, signInWithGoogle } = useAuth();
  const { showToast } = useFeedback();
  const [pcs, setPcs] = useState<ReadyPC[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [showSignInPrompt, setShowSignInPrompt] = useState(false);
  const [addingId, setAddingId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  async function fetchPCs() {
    setLoading(true);
    setFetchError(null);
    try {
      const { data, error } = await supabase
        .from("ready_pcs")
        .select("*")
        .eq("active", true)
        .order("price", { ascending: true });

      if (error) {
        setFetchError(error.message);
      } else {
        setPcs((data ?? []) as ReadyPC[]);
      }
    } catch (err) {
      setFetchError(err instanceof Error ? err.message : "Failed to load ready PCs.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => {
      void fetchPCs();
    });
  }, []);

  async function handleAddToCart(pc: ReadyPC) {
    if (!user) {
      setShowSignInPrompt(true);
      return;
    }

    setAddingId(pc.id);

    try {
      const { ok, error } = await addOrIncrementCartItem(supabase, {
        userId: user.id,
        name: pc.name,
        price: pc.price,
        image: pc.image,
        quantity: 1,
      });

      if (!ok) {
        showToast("Couldn't add to cart: " + (error || "Unknown error"), "error");
        return;
      }

      if (typeof window !== "undefined") window.dispatchEvent(new Event("zen-cart-updated"));
      setToastMessage(`${pc.name} added to cart!`);
      setTimeout(() => setToastMessage(null), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setAddingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Header */}
      <section className="border-b border-zinc-900 bg-black px-6 py-5 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[4px] text-red-500">
              Ready PCs
            </p>
            <h1 className="text-2xl font-black text-white sm:text-3xl">
              Pre-Built Gaming Systems
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-zinc-400">
              Browse our professionally assembled gaming PCs designed for performance,
              reliability, and upgradeability. All systems include our 3-year system warranty.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-3.5 py-2 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>3-Year System Warranty Included</span>
          </div>
        </div>
      </section>

      {/* PC Grid - Compact, fits cleanly in viewport */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {fetchError ? (
          <ErrorFallbackBanner
            title="Could not load Ready PCs"
            message={fetchError}
            onRetry={fetchPCs}
          />
        ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4"
              />
            ))
          ) : pcs.map((pc) => (
            <div
              key={`${pc.id}-${pc.name}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 transition hover:border-red-500/60"
            >
              <Link href={`/ready-pcs/${pc.id}`} className="block">
                {/* Image Box */}
                <div className="relative mb-3 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-zinc-800/80 bg-black">
                  {pc.badge && (
                    <span className="absolute right-2.5 top-2.5 z-10 rounded bg-red-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                      {pc.badge}
                    </span>
                  )}
                  <div className="relative h-32 w-32 transition-transform duration-300 group-hover:scale-105">
                    <SafeImage
                      src={normalizeImagePath(pc.image)}
                      alt={pc.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 200px"
                      className="object-contain p-1.5"
                    />
                  </div>
                </div>

                {/* Info */}
                <h2 className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                  {pc.name}
                </h2>

                <div className="mt-0.5">
                  <PriceTag price={pc.price} mrp={pc.mrp} />
                </div>

                {/* Specs */}
                <ul className="mt-3 space-y-1 border-t border-zinc-800/80 pt-2.5 text-[11px] text-zinc-300">
                  {pc.specs.map((spec, i) => (
                    <li key={i} className="truncate text-zinc-400">
                      • {spec}
                    </li>
                  ))}
                </ul>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-950/30 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                    <ShieldCheck className="h-3 w-3" />
                    3-Year Warranty
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400 group-hover:text-red-300">
                    View Full Specs
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>

              {/* Action Button */}
              <div className="mt-3 sm:mt-4">
                <button
                  type="button"
                  disabled={addingId === pc.id}
                  onClick={() => handleAddToCart(pc)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>{addingId === pc.id ? "Adding..." : "Add to Cart"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        )}
      </section>

      {/* Simple Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-xs font-bold text-white shadow-xl">
          {toastMessage}
        </div>
      )}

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
