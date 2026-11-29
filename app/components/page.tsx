// app/components/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { AUTHENTIC_COMPONENTS, resolveComponentWarranty } from "@/lib/components-data";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Tv,
  Zap,
  Cpu,
  Layers,
  Sliders,
  HardDrive,
  Wind,
  Box,
  Sparkles,
  Search,
  ShoppingCart,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Ban,
  Truck,
  Plus,
  Minus,
  LayoutGrid,
  ExternalLink,
  PackageCheck,
  AlertCircle,
  FileText,
} from "lucide-react";

const supabase = createClient();

interface ComponentItem {
  id: number;
  name: string;
  category: "gpu" | "psu" | "cpu" | "motherboard" | "ram" | "storage" | "cooling" | "case" | "thermal_paste";
  price: number;
  stock: number;
  active: boolean;
  brand: string;
  warranty: string;
  socket?: string | null;
  chipset?: string | null;
  capacity?: string | null;
  speed?: string | null;
  wattage?: string | null;
  efficiency?: string | null;
  form_factor?: string | null;
  image_url?: string | null;
  benchmark_score?: number | null;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

const CATEGORY_TABS: {
  key: string;
  label: string;
  icon: any;
  description: string;
}[] = [
  { key: "all", label: "All Hardware", icon: LayoutGrid, description: "Browse our entire catalog of 281+ authentic retail components." },
  { key: "gpu", label: "Graphics Cards", icon: Tv, description: "NVIDIA RTX 50 & 40 Series, AMD Radeon RX 7000 Series & Intel Arc." },
  { key: "psu", label: "Power Supplies", icon: Zap, description: "Tier-A Gold & Platinum ATX 3.0 / PCIe 5.0 high-wattage power supplies." },
  { key: "cpu", label: "Processors", icon: Cpu, description: "AMD Ryzen 9000, 7000X3D, 5000 & Intel Core Ultra / 14th Gen CPUs." },
  { key: "motherboard", label: "Motherboards", icon: Layers, description: "AM5, AM4, LGA1700, and LGA1851 gaming & workstation motherboards." },
  { key: "ram", label: "Memory (RAM)", icon: Sliders, description: "High-frequency low-latency DDR5 & DDR4 dual-channel memory kits." },
  { key: "storage", label: "Storage (SSDs)", icon: HardDrive, description: "Blazing fast PCIe Gen4 & Gen5 NVMe M.2 solid-state drives." },
  { key: "cooling", label: "Coolers & AIOs", icon: Wind, description: "360mm / 240mm liquid AIOs and high-TDP dual-tower air coolers." },
  { key: "case", label: "Cases & Cabinets", icon: Box, description: "High-airflow mesh and dual-chamber panoramic glass chassis." },
  { key: "thermal_paste", label: "Thermal Paste", icon: Sparkles, description: "Enthusiast-grade thermal compounds for sub-ambient heat transfer." },
];

function getCategoryWarranty(category: string, brand: string, name: string): string {
  const brandLower = (brand || "").toLowerCase();
  const nameLower = (name || "").toLowerCase();

  if (category === "psu") {
    if (brandLower.includes("seasonic") || brandLower.includes("corsair")) {
      return "10-Yr Brand Warranty (Serviced by Brand)";
    }
    if (brandLower.includes("deepcool") || brandLower.includes("cooler master") || brandLower.includes("msi")) {
      return "5 to 10-Yr Brand Warranty (Serviced by Brand)";
    }
    return "5-Yr Brand Warranty (Serviced by Brand)";
  }

  if (category === "gpu") {
    if (brandLower.includes("zotac")) {
      return "3+2 Yr Brand Warranty (Serviced by ZOTAC)";
    }
    return "3-Yr Brand Warranty (Serviced by Brand)";
  }

  if (category === "cpu") {
    return "3-Yr Brand Warranty (Serviced by AMD/Intel)";
  }

  if (category === "ram") {
    return "Lifetime Brand Warranty (Serviced by Brand)";
  }

  if (category === "storage") {
    return "5-Yr Brand Warranty (Serviced by Brand)";
  }

  if (category === "cooling") {
    if (nameLower.includes("360") || nameLower.includes("liquid") || nameLower.includes("aio")) {
      return "3 to 6-Yr Brand Warranty (Serviced by Brand)";
    }
    return "2 to 3-Yr Brand Warranty (Serviced by Brand)";
  }

  if (category === "thermal_paste") {
    return "Factory Sealed Authentic Syringe";
  }

  if (category === "case") {
    return "1 to 2-Yr Brand Warranty (Serviced by Brand)";
  }

  return "Official Brand Warranty (Serviced by Brand)";
}

export default function ComponentsStorePage() {
  const router = useRouter();
  const { user, signInWithGoogle } = useAuth();

  const [items, setItems] = useState<ComponentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "name-asc">("featured");

  // Quantity selection per component
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [addingId, setAddingId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showSignInPrompt, setShowSignInPrompt] = useState(false);
  const [cartCount, setCartCount] = useState<number>(0);

  // Load components from Supabase and merge with AUTHENTIC_COMPONENTS
  useEffect(() => {
    async function fetchCatalog() {
      setLoading(true);
      try {
        const { data: dbData } = await supabase
          .from("components")
          .select("*")
          .eq("active", true);

        const list: ComponentItem[] = [];

        if (dbData && dbData.length > 0) {
          dbData.forEach((row: any) => {
            list.push({
              id: row.id,
              name: row.name,
              category: row.category,
              price: row.price,
              stock: row.stock ?? 10,
              active: row.active ?? true,
              brand: row.brand || "Zen Hardware",
              warranty: row.warranty || resolveComponentWarranty(row),
              socket: row.socket,
              chipset: row.chipset,
              capacity: row.capacity,
              speed: row.speed,
              wattage: row.wattage,
              efficiency: row.efficiency,
              form_factor: row.form_factor,
              image_url: row.image_url,
              benchmark_score: row.benchmark_score,
            });
          });
        }

        // Merge in all authentic components to guarantee full 281-item catalog
        const existingNames = new Set(list.map((c) => c.name.toLowerCase().trim()));
        let synthId = 30000;

        for (const seed of AUTHENTIC_COMPONENTS) {
          if (!existingNames.has(seed.name.toLowerCase().trim())) {
            list.push({
              id: synthId++,
              name: seed.name,
              category: seed.category,
              price: seed.price,
              stock: seed.stock,
              active: seed.active,
              brand: seed.brand,
              warranty: seed.warranty || resolveComponentWarranty(seed),
              socket: seed.socket ?? null,
              chipset: seed.chipset ?? null,
              capacity: seed.capacity ?? null,
              speed: seed.speed ?? null,
              wattage: seed.wattage ?? null,
              efficiency: seed.efficiency ?? null,
              form_factor: seed.form_factor ?? null,
              image_url: seed.image_url ?? null,
              benchmark_score: seed.benchmark_score ?? null,
            });
          }
        }

        setItems(list);
      } catch (err) {
        console.error("Failed to load components:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCatalog();
  }, []);

  // Fetch current user's cart item count
  useEffect(() => {
    if (!user) {
      setCartCount(0);
      return;
    }

    async function fetchCartCount() {
      const { data } = await supabase
        .from("cart_items")
        .select("quantity")
        .eq("user_id", user!.id);

      if (data) {
        const total = data.reduce((sum, item) => sum + (item.quantity || 1), 0);
        setCartCount(total);
      }
    }

    fetchCartCount();
  }, [user, toastMessage]);

  // Extract distinct brand list
  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    items.forEach((item) => {
      if (item.brand && item.brand.trim()) {
        brandsSet.add(item.brand.trim());
      }
    });
    return Array.from(brandsSet).sort((a, b) => a.localeCompare(b));
  }, [items]);

  // Filter and Sort components
  const filteredItems = useMemo(() => {
    let result = [...items];

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand !== "all") {
      result = result.filter(
        (item) => item.brand.toLowerCase() === selectedBrand.toLowerCase()
      );
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((item) => {
        return (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          (item.capacity && item.capacity.toLowerCase().includes(q)) ||
          (item.socket && item.socket.toLowerCase().includes(q)) ||
          (item.chipset && item.chipset.toLowerCase().includes(q)) ||
          (item.wattage && item.wattage.toLowerCase().includes(q)) ||
          (item.speed && item.speed.toLowerCase().includes(q)) ||
          (item.efficiency && item.efficiency.toLowerCase().includes(q)) ||
          (item.form_factor && item.form_factor.toLowerCase().includes(q))
        );
      });
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // "featured": prioritize items with higher benchmark scores or high demand
      result.sort((a, b) => {
        const scoreA = a.benchmark_score ?? 0;
        const scoreB = b.benchmark_score ?? 0;
        if (scoreA !== scoreB) return scoreB - scoreA;
        return a.name.localeCompare(b.name);
      });
    }

    return result;
  }, [items, selectedCategory, selectedBrand, searchQuery, sortBy]);

  // Quantity handler
  function handleQuantityChange(itemId: number, delta: number) {
    setQuantities((prev) => {
      const current = prev[itemId] || 1;
      const next = Math.max(1, Math.min(10, current + delta));
      return { ...prev, [itemId]: next };
    });
  }

  // Add component to cart
  async function handleAddToCart(item: ComponentItem, redirectCheckout: boolean = false) {
    if (!user) {
      setShowSignInPrompt(true);
      return;
    }

    setAddingId(item.id);
    const qty = quantities[item.id] || 1;

    try {
      // Check if item already exists in cart for this user
      const { data: existing } = await supabase
        .from("cart_items")
        .select("id, quantity")
        .eq("user_id", user.id)
        .eq("name", item.name)
        .maybeSingle();

      if (existing) {
        const newQty = existing.quantity + qty;
        await supabase
          .from("cart_items")
          .update({ quantity: newQty })
          .eq("id", existing.id);
      } else {
        const { error: insertError } = await supabase.from("cart_items").insert({
          user_id: user.id,
          name: item.name,
          price: item.price,
          quantity: qty,
        });

        if (insertError) {
          alert("Couldn't add to cart: " + insertError.message);
          return;
        }
      }

      setToastMessage(`✓ Added ${qty}x ${item.name} to cart!`);
      setTimeout(() => setToastMessage(null), 4000);

      if (redirectCheckout) {
        router.push("/cart");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAddingId(null);
    }
  }

  const currentTabInfo = CATEGORY_TABS.find((t) => t.key === selectedCategory) || CATEGORY_TABS[0];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* Header & Hero */}
      <section className="relative overflow-hidden border-b border-zinc-900 bg-gradient-to-b from-zinc-950 via-black to-black px-6 py-12 lg:py-16 lg:px-8">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-96 rounded-full bg-red-600/10 blur-[130px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/30 px-3 py-1 mb-4">
                <PackageCheck className="h-3.5 w-3.5 text-red-400" />
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-red-400">
                  Genuine Hardware & Upgrades Store
                </span>
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
                PC Components <span className="text-red-500">& Upgrades</span>
              </h1>
              <p className="mt-3 max-w-2xl text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Need just a graphics card, a higher-wattage power supply, or enthusiast-grade thermal paste? 
                Purchase authentic, individual components at real Indian retail market pricing. 
                <strong className="text-zinc-200"> Components warranty is up to the brand itself (not Zen PCs), and like always, all sales are strictly final with no refunds.</strong>
              </p>
            </div>

            {/* Quick Stats / Highlights */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-left">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">Live Inventory</span>
                <span className="text-sm font-extrabold text-white">{items.length} Products</span>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-left">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">Warranty Provider</span>
                <span className="text-sm font-extrabold text-amber-400">Brand Direct (Not Us)</span>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-left">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">Return Policy</span>
                <span className="text-sm font-extrabold text-red-400">No Refunds (Final)</span>
              </div>
            </div>
          </div>

          {/* Trust Value Badges Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 pt-6 border-t border-zinc-900 text-xs">
            <div className="flex items-center gap-2 text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-red-500 shrink-0" />
              <span>100% Brand-New Sealed Units</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
              <span className="text-zinc-300 font-medium">Warranty Up to Brand (Not Us)</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Ban className="h-4 w-4 text-red-500 shrink-0" />
              <span className="text-zinc-300 font-medium">Strictly No Refunds (All Sales Final)</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Truck className="h-4 w-4 text-red-500 shrink-0" />
              <span>Pan-India Insured Dispatch</span>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent Policy Alert Banner */}
      <section className="border-b border-zinc-900 bg-zinc-950 px-6 py-4 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-xl border border-amber-900/40 bg-amber-950/20 p-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-amber-600/20 p-2 text-amber-400 shrink-0 mt-0.5">
                <ShieldAlert className="h-4 w-4" />
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-white text-sm">
                    Important: Components Warranty &amp; No-Refund Policy
                  </span>
                  <span className="rounded bg-red-950 border border-red-800/60 px-2 py-0.5 text-[10px] font-extrabold uppercase text-red-300">
                    All Sales Final • No Refunds
                  </span>
                </div>
                <p className="text-zinc-300 leading-relaxed">
                  <strong>Warranty is up to the Brand itself, not to Zen PCs:</strong> All individual components carry official manufacturer warranties serviced directly by the brand (e.g. ASUS, MSI, ZOTAC, Seasonic, AMD, Intel, Corsair, DeepCool) through their authorized national service centers. We provide genuine sealed retail units with official GST invoices for brand RMA registration.
                </p>
                <p className="text-zinc-400 leading-relaxed">
                  <strong>Strictly No Returns &amp; No Refunds:</strong> Just like always, all orders are final once dispatched. We do not accept returns or issue cash refunds for buyer remorse or external incompatibility. Any hardware failure is serviced exclusively under the manufacturer&apos;s brand warranty.
                </p>
              </div>
            </div>
            <Link
              href="/terms"
              className="inline-flex items-center gap-1.5 shrink-0 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:border-zinc-700 hover:text-white transition self-start md:self-center"
            >
              <span>Terms of Sale</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        {/* Category Navigation Pills */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedCategory === tab.key;
            const count = tab.key === "all" ? items.length : items.filter((i) => i.category === tab.key).length;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setSelectedCategory(tab.key);
                  setSelectedBrand("all");
                }}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-red-600 text-white shadow-lg shadow-red-950/40"
                    : "border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700 hover:text-white"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isSelected ? "text-white" : "text-zinc-400"}`} />
                <span>{tab.label}</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    isSelected ? "bg-red-700 text-white" : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Description Banner */}
        <div className="mb-6 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-4 text-xs text-zinc-400 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-red-600/10 p-1.5 text-red-500">
              <currentTabInfo.icon className="h-4 w-4" />
            </div>
            <div>
              <span className="font-bold text-white mr-2">{currentTabInfo.label}:</span>
              <span>{currentTabInfo.description}</span>
            </div>
          </div>
          {selectedCategory !== "all" && (
            <button
              onClick={() => setSelectedCategory("all")}
              className="text-[11px] font-bold text-red-400 hover:text-red-300 underline self-start sm:self-auto"
            >
              Reset to All Hardware
            </button>
          )}
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-12 items-center">
          {/* Search Box */}
          <div className="relative lg:col-span-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by model, brand, socket, chipset, wattage..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 py-2.5 pl-10 pr-10 text-xs text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Brand Selector */}
          <div className="lg:col-span-4 flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-400 shrink-0">Brand:</span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2.5 text-xs text-zinc-200 focus:border-red-500 focus:outline-none"
            >
              <option value="all">All Brands ({availableBrands.length})</option>
              {availableBrands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-400 shrink-0">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2.5 text-xs text-zinc-200 focus:border-red-500 focus:outline-none"
            >
              <option value="featured">Featured / Performance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
            <p className="mt-4 text-xs font-semibold text-zinc-400">Loading authentic components catalog...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          /* Empty State */
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-12 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-zinc-600 mb-3" />
            <h3 className="text-base font-bold text-white">No components matched your filter</h3>
            <p className="mt-1 text-xs text-zinc-400">
              Try clearing your search term &apos;{searchQuery}&apos; or reset the brand filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedBrand("all");
                setSelectedCategory("all");
              }}
              className="mt-4 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 transition"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          /* Products Grid */
          <div>
            <div className="mb-4 flex items-center justify-between text-xs text-zinc-400">
              <span>Showing <strong className="text-white">{filteredItems.length}</strong> components</span>
              {selectedBrand !== "all" && (
                <span>Filtered by: <strong className="text-red-400">{selectedBrand}</strong></span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {filteredItems.map((item) => {
                const qty = quantities[item.id] || 1;
                const warranty = getCategoryWarranty(item.category, item.brand, item.name);
                const isAdding = addingId === item.id;

                return (
                  <div
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 transition duration-200 hover:border-zinc-700 hover:bg-zinc-900/80 shadow-md"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border border-zinc-800 bg-zinc-800/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-300">
                          {item.brand}
                        </span>

                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                          In Stock ({item.stock} left)
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="mt-3 text-sm font-bold text-white leading-snug group-hover:text-red-400 transition-colors">
                        {item.name}
                      </h3>

                      {/* Key Technical Specs Pills */}
                      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                        {item.capacity && (
                          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-medium text-zinc-300">
                            {item.capacity}
                          </span>
                        )}
                        {item.speed && (
                          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-medium text-zinc-300">
                            {item.speed}
                          </span>
                        )}
                        {item.wattage && (
                          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-medium text-zinc-300">
                            {item.wattage}
                          </span>
                        )}
                        {item.efficiency && (
                          <span className="rounded bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 font-semibold text-emerald-400">
                            {item.efficiency}
                          </span>
                        )}
                        {item.socket && (
                          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-medium text-zinc-300">
                            Socket {item.socket}
                          </span>
                        )}
                        {item.chipset && (
                          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-medium text-zinc-300">
                            {item.chipset}
                          </span>
                        )}
                        {item.form_factor && (
                          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-medium text-zinc-300">
                            {item.form_factor}
                          </span>
                        )}
                        {item.benchmark_score && (
                          <span className="rounded bg-red-950/40 border border-red-900/40 px-2 py-0.5 font-bold text-red-400">
                            Score: {item.benchmark_score}
                          </span>
                        )}
                      </div>

                      {/* Official Company Warranty & No-Refund Tag */}
                      <div className="mt-3.5 space-y-1 rounded-xl border border-zinc-800/60 bg-black/40 p-2.5 text-[11px]">
                        <div className="flex items-center gap-1.5 text-zinc-200">
                          <ShieldCheck className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          <span className="font-semibold">{item.warranty || resolveComponentWarranty(item)}</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1 border-t border-zinc-800/50">
                          <span>Company Warranty: Serviced by {item.brand} (not us)</span>
                          <span className="font-semibold text-red-400">No Refunds</span>
                        </div>
                      </div>
                    </div>

                    {/* Price & Purchase Actions */}
                    <div className="mt-5 border-t border-zinc-800/80 pt-4">
                      <div className="flex items-baseline justify-between mb-3">
                        <div>
                          <div className="text-lg font-black text-white">
                            {formatPrice(item.price)}
                          </div>
                          <div className="text-[10px] text-zinc-500">
                            Incl. of 18% GST (Official Invoice)
                          </div>
                        </div>

                        {/* Quantity Selector */}
                        <div className="flex items-center rounded-lg border border-zinc-800 bg-zinc-950 px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="p-1 text-zinc-400 hover:text-white transition disabled:opacity-30"
                            disabled={qty <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-white">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="p-1 text-zinc-400 hover:text-white transition disabled:opacity-30"
                            disabled={qty >= Math.min(10, item.stock)}
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          disabled={isAdding}
                          onClick={() => handleAddToCart(item, false)}
                          className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800/80 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-700 hover:text-white disabled:opacity-50"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>{isAdding ? "Adding..." : "Add to Cart"}</span>
                        </button>

                        <button
                          type="button"
                          disabled={isAdding}
                          onClick={() => handleAddToCart(item, true)}
                          className="flex items-center justify-center gap-1.5 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 shadow-sm shadow-red-950/40 disabled:opacity-50"
                        >
                          <span>Buy Now</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Comprehensive Policy Terms Section */}
      <section className="border-t border-zinc-900 bg-zinc-950 px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-red-500">
              Policies &amp; Disclaimers
            </span>
            <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
              Standalone Component Warranty &amp; Return Policy
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Card 1: Brand-Direct Warranty Disclaimer */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-amber-600/10 p-2 text-amber-500">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">
                  Component Warranty is Up to the Brand Itself
                </h3>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                All individual computer hardware components (Graphics Cards, Power Supplies, Processors, Motherboards, Memory, Storage, Coolers, Cases, and Thermal Compounds) sold on this page carry the official brand manufacturer warranty (ranging from 1 to 10 years depending on the brand).
              </p>
              <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-400 space-y-2.5">
                <p>
                  <strong className="text-white">Serviced by the Brand, Not by Us:</strong> Any warranty claim, technical diagnosis, repair, or replacement is serviced directly by the respective manufacturer (e.g. ASUS, MSI, ZOTAC, Seasonic, AMD, Intel, Corsair, DeepCool) through their authorized service centers across India. Zen PCs does not provide custom RMA or assembly warranty on standalone component purchases.
                </p>
                <p>
                  <strong className="text-white">Authorized GST Tax Invoices:</strong> Every component shipment includes an authentic GST invoice detailing product serial numbers, allowing you to register the product and claim hassle-free warranty directly from the brand.
                </p>
              </div>
            </div>

            {/* Card 2: Strict No Refunds Policy */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-red-600/10 p-2 text-red-500">
                  <Ban className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">
                  Strictly No Returns &amp; No Refunds (All Sales Final)
                </h3>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Like always across all Zen PCs transactions, we operate under a strict <strong>No Returns and No Cash Refunds Policy</strong> once an order is placed and component unboxing or dispatch has commenced.
              </p>
              <div className="rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-400 space-y-2.5">
                <p>
                  <strong className="text-white">All Sales Final:</strong> Order cancellations, buyer remorse, change of mind, external financial delays, or incompatibility with your personal setup do not qualify for a return or cash refund. Please verify part compatibility before completing your order.
                </p>
                <p>
                  <strong className="text-white">Defective on Arrival:</strong> In the rare event of a component arriving non-functional from the factory, it is serviced and replaced under the manufacturer&apos;s standard warranty protocol, never via cash refund.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Bottom Cart Bar */}
      {cartCount > 0 && (
        <aside aria-label="Cart Summary" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-xl">
          <div className="flex items-center justify-between rounded-2xl border border-red-500/40 bg-zinc-950/95 px-5 py-3.5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-600/20 text-red-500">
                <ShoppingCart className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">
                  {cartCount} item{cartCount > 1 ? "s" : ""} in your cart
                </p>
                <p className="text-[10px] text-zinc-400">
                  Warranty is up to brand (not us) • Strictly no refunds (all sales final).
                </p>
              </div>
            </div>

            <Link
              href="/cart"
              className="flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700 shrink-0"
            >
              <span>View Cart</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <aside aria-label="Notifications" className="fixed bottom-24 right-6 z-50 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-xs font-bold text-white shadow-2xl flex items-center gap-3">
          <span>{toastMessage}</span>
          <Link href="/cart" className="text-red-400 hover:text-red-300 underline font-semibold">
            Open Cart
          </Link>
        </aside>
      )}

      {/* Sign-In Prompt Modal */}
      {showSignInPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <h3 className="text-base font-bold text-white">
              Sign in to add to cart
            </h3>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              Sign in with your Google account to save components to your cart. Please note: standalone component warranties are handled directly by the brand (not Zen PCs) and all sales are strictly final with no refunds.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSignInPrompt(false)}
                className="rounded-lg border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  signInWithGoogle();
                  setShowSignInPrompt(false);
                }}
                className="rounded-lg bg-red-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-red-700"
              >
                Sign In with Google
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
