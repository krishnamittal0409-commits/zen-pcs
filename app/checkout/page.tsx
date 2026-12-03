// app/checkout/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import Link from "next/link";
import Script from "next/script";
import {
  MapPin,
  Phone,
  User,
  Home,
  Building2,
  Compass,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  BookmarkCheck,
  Zap,
  RotateCcw,
} from "lucide-react";
import {
  AddressData,
  INDIAN_STATES,
  INITIAL_ADDRESS,
  validateAddress,
  formatDeliveryAddress,
  getSavedAddress,
  saveAddressToStorage,
} from "@/lib/address";
import { detectOrderFulfillmentType, injectCustomOrderMessage } from "@/lib/order-pipeline";

const supabase = createClient();

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => Promise<void>;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  config?: Record<string, unknown>;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, callback: (response: { error: { description: string } }) => void) => void;
    };
  }
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);

    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const { user, loading: authLoading } = useAuth();
  const { showToast } = useFeedback();
  const router = useRouter();

  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"online" | "bank_upi" | "cod">("online");
  const [bankUtrRef, setBankUtrRef] = useState<string>("");

  // Advanced Structured Address State
  const [address, setAddress] = useState<AddressData>(INITIAL_ADDRESS);
  const [saveToProfile, setSaveToProfile] = useState<boolean>(true);
  const [savedAddress, setSavedAddress] = useState<AddressData | null>(null);
  const [isUsingSaved, setIsUsingSaved] = useState<boolean>(false);
  const [customOrderNote, setCustomOrderNote] = useState<string>("");
  const [promoDiscount, setPromoDiscount] = useState<number>(0);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      Promise.resolve().then(() => setLoading(false));
      return;
    }

    async function loadData() {
      // 1. Fetch Cart Items for this user
      const { data: cartData } = await supabase
        .from("cart_items")
        .select("id, name, price, quantity")
        .eq("user_id", user!.id)
        .order("added_at", { ascending: true });

      const loadedItems = (cartData ?? []) as CartItem[];
      setItems(loadedItems);

      const loadedSubtotal = loadedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      if (loadedSubtotal >= 200000) {
        setPaymentMethod("bank_upi");
      }

      if (typeof window !== "undefined") {
        const savedPromo = sessionStorage.getItem("zen_promo_code");
        if (savedPromo === "ZEN5000" || savedPromo === "ZENPRO") {
          setPromoDiscount(2500);
        }
      }

      // 2. Load Saved Profile Address (LocalStorage priority, with Supabase past order fallback)
      const cached = getSavedAddress(user!.id);
      if (cached) {
        setSavedAddress(cached);
        // Pre-fill automatically if user hasn't typed yet
        setAddress((prev) => (prev.flatBuilding ? prev : cached));
        setIsUsingSaved(true);
      } else {
        // Fallback: check their most recent order in Supabase
        const { data: recentOrders } = await supabase
          .from("orders")
          .select("customer_name, customer_phone, customer_address")
          .eq("user_id", user!.id)
          .order("created_at", { ascending: false })
          .limit(1);

        if (recentOrders && recentOrders.length > 0) {
          const lastOrder = recentOrders[0];
          const rawAddr = (lastOrder.customer_address || "").split(/\[Payment:/i)[0].trim();
          if (rawAddr) {
            const fallbackAddr: AddressData = {
              fullName: lastOrder.customer_name || "",
              phone: (lastOrder.customer_phone || "").replace(/\D/g, "").slice(-10),
              flatBuilding: rawAddr.split(",")[0] || rawAddr,
              streetArea: rawAddr.split(",")[1] || "Sector / Area",
              landmark: "",
              city: "City",
              state: "Delhi (NCT)",
              pincode: rawAddr.match(/\b\d{6}\b/)?.[0] || "",
              addressType: rawAddr.includes("Office") ? "Office" : rawAddr.includes("Studio") ? "Studio" : "Home",
            };
            setSavedAddress(fallbackAddr);
          }
        }
      }

      setLoading(false);
    }

    loadData();
  }, [user, authLoading]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const effectivePromoDiscount = subtotal >= 10000 ? promoDiscount : 0;
  const total = Math.max(0, subtotal - effectivePromoDiscount);

  async function finalizeByopSubmissions(paymentMode: "online" | "bank_upi" | "cod") {
    const byopIds = items
      .map((item) => {
        const match = item.name.match(/BYOP Assembly Service \(#(\d+)/i);
        return match ? Number(match[1]) : null;
      })
      .filter((id): id is number => id !== null && !isNaN(id));

    if (byopIds.length > 0) {
      const nextStatus =
        paymentMode === "online"
          ? "paid - waiting for parts"
          : paymentMode === "bank_upi"
          ? "pending bank verification - waiting for parts"
          : "confirmed - waiting for parts";
      await supabase
        .from("custom_build_submissions")
        .update({ status: nextStatus })
        .in("id", byopIds);
    }

    // Best-effort stock decrement for standalone components
    try {
      const itemNames = items.map((i) => i.name);
      const { data: compRows } = await supabase
        .from("components")
        .select("id, name, stock")
        .in("name", itemNames);

      for (const comp of compRows ?? []) {
        const orderedQty = items
          .filter((i) => i.name === comp.name)
          .reduce((s, i) => s + i.quantity, 0);
        if (orderedQty > 0 && typeof comp.stock === "number") {
          await supabase
            .from("components")
            .update({ stock: Math.max(0, comp.stock - orderedQty) })
            .eq("id", comp.id);
        }
      }
    } catch {
      // Non-blocking if RLS restricts direct stock decrement
    }

    if (typeof window !== "undefined") {
      sessionStorage.removeItem("zen_promo_code");
      window.dispatchEvent(new Event("zen-cart-updated"));
    }
  }

  function handleApplySavedAddress() {
    if (!savedAddress) return;
    setAddress({ ...savedAddress });
    setIsUsingSaved(true);
    setFormError(null);
  }

  function handleResetAddress() {
    setAddress({ ...INITIAL_ADDRESS, fullName: address.fullName });
    setIsUsingSaved(false);
  }

  /** Look up actual supplier cost_price across components & ready_pcs for exact P&L tracking. */
  async function computeExactOrderCost(cartItems: CartItem[]): Promise<number> {
    try {
      const names = Array.from(new Set(cartItems.map((i) => i.name.trim()).filter(Boolean)));
      if (names.length === 0) return 0;

      const [compRes, pcRes] = await Promise.all([
        supabase.from("components").select("name, cost_price").in("name", names),
        supabase.from("ready_pcs").select("name, cost_price").in("name", names),
      ]);

      const costByName = new Map<string, number>();
      for (const row of (compRes.data ?? []) as { name: string; cost_price?: number | null }[]) {
        if (row.cost_price != null) costByName.set(row.name.trim().toLowerCase(), Number(row.cost_price));
      }
      for (const row of (pcRes.data ?? []) as { name: string; cost_price?: number | null }[]) {
        if (row.cost_price != null) costByName.set(row.name.trim().toLowerCase(), Number(row.cost_price));
      }

      let totalCost = 0;
      for (const item of cartItems) {
        const key = item.name.trim().toLowerCase();
        const unitCost =
          costByName.get(key) ??
          (key.includes("byop") || key.includes("assembly") || key.includes("os ")
            ? Math.round(item.price * 0.2)
            : Math.round(item.price * 0.85));
        totalCost += unitCost * item.quantity;
      }
      return Math.round(totalCost);
    } catch {
      return Math.round(total * 0.85);
    }
  }

  /** Insert order with exact cost_price, falling back gracefully if cost_price column isn't migrated yet. */
  async function insertOrderWithCost(
    basePayload: Record<string, unknown>,
    exactCost: number
  ) {
    const firstTry = await supabase
      .from("orders")
      .insert({ ...basePayload, cost_price: exactCost })
      .select()
      .single();

    if (!firstTry.error) return firstTry;
    if (firstTry.error.message?.toLowerCase().includes("cost_price")) {
      return supabase.from("orders").insert(basePayload).select().single();
    }
    return firstTry;
  }

  async function handleCodOrder() {
    if (!user) return;
    setPlacingOrder(true);

    const exactCost = await computeExactOrderCost(items);
    const formattedAddress = formatDeliveryAddress(address);
    const hasByopItem = items.some((i) => i.name.toLowerCase().includes("byop"));
    const fullAddressPayload = injectCustomOrderMessage(
      `${formattedAddress}${hasByopItem ? "\n\n[BYOP]" : ""}\n\n[Payment: Cash on Delivery / Pay on Setup]`,
      customOrderNote
    );

    const { data: order, error: orderError } = await insertOrderWithCost(
      {
        user_id: user.id,
        total,
        status: "Pending (Cash on Delivery)",
        customer_name: address.fullName.trim(),
        customer_phone: address.phone.trim(),
        customer_address: fullAddressPayload,
      },
      exactCost
    );

    if (orderError || !order) {
      setPlacingOrder(false);
      showToast("Couldn't place order: " + (orderError?.message ?? "unknown error"), "error");
      return;
    }

    const orderItemRows = items.map((item) => ({
      order_id: order.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItemRows);

    if (itemsError) {
      setPlacingOrder(false);
      showToast("Order created, but couldn't save items: " + itemsError.message, "error");
      return;
    }

    // Persist address to profile if checked
    if (saveToProfile) {
      saveAddressToStorage(user.id, address);
    }

    const cartIds = items.map((item) => item.id);
    await supabase.from("cart_items").delete().in("id", cartIds);
    await finalizeByopSubmissions("cod");

    setPlacingOrder(false);
    router.push(`/order-confirmation?order=${order.id}&payment=cod`);
  }

  async function handleBankUpiOrder() {
    if (!user) return;
    setPlacingOrder(true);

    const exactCost = await computeExactOrderCost(items);
    const formattedAddress = formatDeliveryAddress(address);
    const hasByopItem = items.some((i) => i.name.toLowerCase().includes("byop"));
    const utrNote = bankUtrRef.trim() ? ` | Ref/UTR: ${bankUtrRef.trim()}` : "";
    const fullAddressPayload = injectCustomOrderMessage(
      `${formattedAddress}${hasByopItem ? "\n\n[BYOP]" : ""}\n\n[Payment: Zero-Fee NEFT/RTGS/IMPS/UPI${utrNote}]`,
      customOrderNote
    );

    const { data: order, error: orderError } = await insertOrderWithCost(
      {
        user_id: user.id,
        total,
        status: "Pending Verification (NEFT / RTGS / UPI)",
        customer_name: address.fullName.trim(),
        customer_phone: address.phone.trim(),
        customer_address: fullAddressPayload,
      },
      exactCost
    );

    if (orderError || !order) {
      setPlacingOrder(false);
      showToast("Couldn't place order: " + (orderError?.message ?? "unknown error"), "error");
      return;
    }

    const orderItemRows = items.map((item) => ({
      order_id: order.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    const { error: itemsError } = await supabase.from("order_items").insert(orderItemRows);

    if (itemsError) {
      setPlacingOrder(false);
      showToast("Order created, but couldn't save items: " + itemsError.message, "error");
      return;
    }

    if (saveToProfile) {
      saveAddressToStorage(user.id, address);
    }

    const cartIds = items.map((item) => item.id);
    await supabase.from("cart_items").delete().in("id", cartIds);
    await finalizeByopSubmissions("bank_upi");

    setPlacingOrder(false);
    router.push(`/order-confirmation?order=${order.id}&payment=bank_upi`);
  }

  async function handleOnlinePayment() {
    if (!user) return;
    setPlacingOrder(true);
    setFormError(null);

    try {
      // 1. Ensure Razorpay script is loaded
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded || typeof window === "undefined" || !window.Razorpay) {
        throw new Error("Unable to load Razorpay payment gateway. Please check your internet connection.");
      }

      // Get current auth session token for authenticated API calls
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      const authHeaders: Record<string, string> = {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      };

      // 2. Create order on backend via Razorpay Test API (server verifies cart total & promo)
      const activePromo =
        typeof window !== "undefined" ? sessionStorage.getItem("zen_promo_code") : null;
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ amount: total, promoCode: activePromo }),
      });

      const orderData = await res.json();

      if (!res.ok || !orderData.orderId) {
        throw new Error(orderData.error || "Failed to initialize payment gateway");
      }

      // Format description and validate phone for Razorpay prefill
      const cleanPhone = address.phone.replace(/\D/g, "").slice(-10);
      const isTenDigitPhone = cleanPhone.length === 10;
      const formattedAddress = formatDeliveryAddress(address);

      // 3. Launch Razorpay modal with test configuration
      const options: RazorpayOptions = {
        key: orderData.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_Tv2S3vyatJ5ixW",
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Zen PCs",
        description: orderData.isCappedForTest
          ? `Zen PCs Order (Gateway test limit: ₹5,00,000)`
          : `Custom PC Order (${items.length} item${items.length > 1 ? "s" : ""})`,
        order_id: orderData.orderId,
        prefill: {
          name: address.fullName.trim(),
          email: user.email ?? "",
          ...(isTenDigitPhone ? { contact: cleanPhone } : {}),
        },
        theme: {
          color: "#d6001c",
        },
        config: {
          display: {
            blocks: {
              zero_fee_upi: {
                name: "UPI & Net Banking",
                instruments: [{ method: "upi" }, { method: "netbanking" }],
              },
              cards: {
                name: "Credit & Debit Cards",
                instruments: [{ method: "card" }],
              },
            },
            sequence: ["block.zero_fee_upi", "block.cards"],
            preferences: {
              show_default_blocks: false,
            },
          },
        },
        modal: {
          ondismiss: () => {
            setPlacingOrder(false);
          },
        },
        handler: async (response: RazorpayResponse) => {
          try {
            // 4. Verify payment signature on the server
            const verifyRes = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: authHeaders,
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (!verifyData.verified) {
              showToast("Payment verification failed: " + (verifyData.error || "Invalid signature"), "error");
              setPlacingOrder(false);
              return;
            }

            // 5. Save order in Supabase with Paid status + exact hardware COGS
            const exactCost = await computeExactOrderCost(items);
            const { data: order, error: orderError } = await insertOrderWithCost(
              {
                user_id: user.id,
                total,
                status: "Paid (Online - Razorpay)",
                customer_name: address.fullName.trim(),
                customer_phone: address.phone.trim(),
                customer_address: injectCustomOrderMessage(
                  `${formattedAddress}${
                    items.some((i) => i.name.toLowerCase().includes("byop")) ? "\n\n[BYOP]" : ""
                  }\n\n[Payment: Paid Online via Razorpay (Test API) | Payment ID: ${response.razorpay_payment_id} | Order ID: ${response.razorpay_order_id}]`,
                  customOrderNote
                ),
              },
              exactCost
            );

            if (orderError || !order) {
              showToast("Payment was successful, but could not save order: " + (orderError?.message ?? "unknown error"), "error");
              setPlacingOrder(false);
              return;
            }

            // 6. Save order items
            const orderItemRows = items.map((item) => ({
              order_id: order.id,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
            }));

            await supabase.from("order_items").insert(orderItemRows);

            // Persist address to profile if checked
            if (saveToProfile) {
              saveAddressToStorage(user.id, address);
            }

            // 7. Clear cart items & update BYOP status
            const cartIds = items.map((item) => item.id);
            await supabase.from("cart_items").delete().in("id", cartIds);
            await finalizeByopSubmissions("online");

            setPlacingOrder(false);
            router.push(`/order-confirmation?order=${order.id}&payment=online&payment_id=${response.razorpay_payment_id}`);
          } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Error finalizing order";
            showToast("Error finalizing order: " + msg, "error");
            setPlacingOrder(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (failResponse) => {
        showToast("Payment Failed: " + (failResponse.error?.description || "Transaction cancelled"), "error");
        setPlacingOrder(false);
      });
      rzp.open();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Payment error occurred";
      setFormError(msg);
      setPlacingOrder(false);
    }
  }

  async function handlePlaceOrder() {
    if (!user) return;

    // Strict validation using our address engine
    const val = validateAddress(address);
    if (!val.isValid) {
      setFormError(val.error);
      return;
    }

    setFormError(null);

    if (paymentMethod === "online") {
      await handleOnlinePayment();
    } else if (paymentMethod === "bank_upi") {
      await handleBankUpiOrder();
    } else {
      await handleCodOrder();
    }
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      <section className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500">
            <ShieldCheck className="h-4 w-4" />
            <span>Secure 256-Bit SSL Checkout</span>
          </div>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
            Order <span className="text-red-500">Checkout</span>
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            Review your custom PC payload, select delivery destination, and confirm payment.
          </p>
        </div>

        {authLoading || loading ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-800 bg-zinc-950 p-16 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-500 border-t-transparent mb-4" />
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Initializing Secure Checkout Pipeline...
            </p>
          </div>
        ) : !user ? (
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 text-center text-gray-400">
            Please sign in to checkout.
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-12 text-center text-gray-400">
            <p className="text-base text-zinc-300">Your cart is currently empty.</p>
            <div className="mt-6">
              <Link
                href="/pc-builder"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Launch PC Builder Studio →
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* 1. Order Summary Card */}
            <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-5">
                <h2 className="flex items-center gap-2.5 text-base font-bold text-white">
                  <span className="h-5 w-1 rounded-full bg-red-600" />
                  Hardware Manifest & Summary
                </h2>
                <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-400">
                  {items.length} {items.length === 1 ? "Configuration" : "Items"}
                </span>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-zinc-300 font-medium truncate pr-4">
                      {item.name} <span className="text-zinc-500">× {item.quantity}</span>
                    </span>
                    <span className="text-white font-bold shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="my-5 border-t border-zinc-800/80" />

              {effectivePromoDiscount > 0 && (
                <div className="mb-3 flex items-center justify-between text-xs font-semibold text-emerald-400">
                  <span>Promo Discount Applied</span>
                  <span>-{formatPrice(effectivePromoDiscount)}</span>
                </div>
              )}

              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-zinc-400 font-bold">Total Payable</span>
                  <p className="text-[11px] text-zinc-500">Includes 18% GST & Insured Air Cargo</p>
                </div>
                <span className="text-2xl font-black text-red-500">{formatPrice(total)}</span>
              </div>
            </div>

            {/* 2. Advanced Structured Delivery Address */}
            <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 sm:p-8 shadow-xl">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800/80 pb-4 mb-6">
                <div>
                  <h2 className="flex items-center gap-2.5 text-base font-bold text-white">
                    <MapPin className="h-4 w-4 text-red-500" />
                    Delivery Destination & Logistics
                  </h2>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    High-value electronic hardware is dispatched in reinforced wooden crates with tamper seals.
                  </p>
                </div>

                {isUsingSaved && (
                  <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    Profile Address Active
                  </span>
                )}
              </div>

              {/* Quick-Fill from Saved Profile Address Banner */}
              {savedAddress && (
                <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-950/20 p-4 transition">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-red-600/20 text-red-400">
                        <Zap className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white">
                            Saved Profile Address Found
                          </span>
                          <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400">
                            {savedAddress.addressType || "Home"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-300">
                          {savedAddress.fullName} • +91 {savedAddress.phone}
                        </p>
                        <p className="text-[11px] text-zinc-400 truncate max-w-md">
                          {savedAddress.flatBuilding}, {savedAddress.streetArea}, {savedAddress.city}, {savedAddress.state} - {savedAddress.pincode}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <button
                        type="button"
                        onClick={handleApplySavedAddress}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-700 shadow-sm"
                      >
                        <Zap className="h-3.5 w-3.5" />
                        Apply Address
                      </button>
                      {isUsingSaved && (
                        <button
                          type="button"
                          onClick={handleResetAddress}
                          className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 py-2 text-xs font-semibold text-zinc-400 hover:text-white"
                          title="Clear and enter different address"
                        >
                          <RotateCcw className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Structured Form Fields */}
              <div className="space-y-4">
                {/* Row 1: Recipient Name & Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                      <User className="h-3.5 w-3.5 text-zinc-500" />
                      Full Recipient Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={address.fullName}
                      onChange={(e) => {
                        setAddress({ ...address, fullName: e.target.value });
                        setIsUsingSaved(false);
                      }}
                      placeholder="e.g. Krishna Mittal"
                      className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                      <Phone className="h-3.5 w-3.5 text-zinc-500" />
                      Contact Mobile (10-Digit) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="absolute left-3.5 text-xs font-bold text-zinc-500 select-none">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={address.phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          setAddress({ ...address, phone: val });
                          setIsUsingSaved(false);
                        }}
                        placeholder="9876543210"
                        className="w-full rounded-xl border border-zinc-800 bg-black/90 pl-12 pr-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition focus:border-red-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Flat / House No / Building */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <Home className="h-3.5 w-3.5 text-zinc-500" />
                    Flat, House No., Building, Suite <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={address.flatBuilding}
                    onChange={(e) => {
                      setAddress({ ...address, flatBuilding: e.target.value });
                      setIsUsingSaved(false);
                    }}
                    placeholder="e.g. Flat 402, Lotus Towers, Block B"
                    className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition focus:border-red-500"
                  />
                </div>

                {/* Row 3: Street / Sector / Area */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <Building2 className="h-3.5 w-3.5 text-zinc-500" />
                    Street, Sector, Road, Colony <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={address.streetArea}
                    onChange={(e) => {
                      setAddress({ ...address, streetArea: e.target.value });
                      setIsUsingSaved(false);
                    }}
                    placeholder="e.g. Sector 62, Near Electronic City"
                    className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition focus:border-red-500"
                  />
                </div>

                {/* Row 4: Landmark (Optional) */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <Compass className="h-3.5 w-3.5 text-zinc-500" />
                    Nearby Landmark <span className="text-[10px] text-zinc-500 font-normal lowercase">(optional, helps technician navigate)</span>
                  </label>
                  <input
                    type="text"
                    value={address.landmark ?? ""}
                    onChange={(e) => {
                      setAddress({ ...address, landmark: e.target.value });
                      setIsUsingSaved(false);
                    }}
                    placeholder="e.g. Opposite Sector 62 Metro Gate 2"
                    className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition focus:border-red-500"
                  />
                </div>

                {/* Row 5: City, State, PIN Code (3 Columns) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                      City / District <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => {
                        setAddress({ ...address, city: e.target.value });
                        setIsUsingSaved(false);
                      }}
                      placeholder="e.g. Noida"
                      className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                      State / UT <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={address.state}
                      onChange={(e) => {
                        setAddress({ ...address, state: e.target.value });
                        setIsUsingSaved(false);
                      }}
                      className="w-full rounded-xl border border-zinc-800 bg-black/90 px-3 py-3 text-xs text-white outline-none transition focus:border-red-500"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st} className="bg-zinc-900 text-white">
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                      6-Digit PIN Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={address.pincode}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setAddress({ ...address, pincode: val });
                        setIsUsingSaved(false);
                      }}
                      placeholder="e.g. 201301"
                      className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition focus:border-red-500"
                    />
                  </div>
                </div>

                {/* Row 6: Address Type Selector */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Address Destination Classification
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { key: "Home", label: "🏠 Home Residence" },
                      { key: "Office", label: "🏢 Corporate / Office" },
                      { key: "Studio", label: "🎨 Studio / Lab" },
                    ].map((t) => (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => {
                          setAddress({ ...address, addressType: t.key as AddressData["addressType"] });
                          setIsUsingSaved(false);
                        }}
                        className={`rounded-xl border py-2.5 px-3 text-xs font-bold transition ${
                          address.addressType === t.key
                            ? "border-red-600 bg-red-600/10 text-white shadow-sm shadow-red-950"
                            : "border-zinc-800 bg-black/40 text-zinc-400 hover:border-zinc-700 hover:text-white"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Row 7: Save to Profile Checkbox */}
                <div className="pt-2">
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={saveToProfile}
                      onChange={(e) => setSaveToProfile(e.target.checked)}
                      className="h-4 w-4 rounded border-zinc-700 bg-black text-red-600 accent-red-600"
                    />
                    <BookmarkCheck className="h-4 w-4 text-red-500" />
                    <span>Save this delivery destination to my account profile for 1-click checkout next time</span>
                  </label>
                </div>

                {/* Real-Time Formatted Dispatch Label Preview */}
                {(address.flatBuilding || address.city || address.pincode) && (
                  <div className="mt-4 rounded-xl border border-zinc-800/80 bg-black/50 p-3.5 text-xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      📦 Live Shipping Label & Tax Invoice Format Preview:
                    </span>
                    <p className="mt-1 font-mono text-[11px] text-zinc-300 leading-relaxed">
                      {formatDeliveryAddress(address)}
                    </p>
                  </div>
                )}

                {detectOrderFulfillmentType(items) === "custom_build" && (
                  <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-950/15 p-4">
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-amber-400">
                      Custom Build Message / Assembly Instructions (Optional)
                    </label>
                    <input
                      type="text"
                      value={customOrderNote}
                      onChange={(e) => setCustomOrderNote(e.target.value)}
                      placeholder="e.g. Enable EXPO/XMP profile, all-black cable routing, custom fan curve"
                      className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-amber-500"
                    />
                  </div>
                )}
              </div>

              {/* Form Validation Error Banner */}
              {formError && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-950/40 p-3.5 text-xs text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                  <span>{formError}</span>
                </div>
              )}
            </div>

            {/* 3. Payment Method Selection */}
            <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 sm:p-8 shadow-xl">
              <h2 className="mb-2 flex items-center gap-2.5 text-base font-bold text-white">
                <span className="h-5 w-1 rounded-full bg-red-600" />
                Payment Gateway & Settlement
              </h2>
              <p className="mb-6 text-xs text-zinc-400">
                Choose zero-fee NEFT/RTGS/IMPS or UPI for high-value builds, online Razorpay settlement, or White-Glove Doorstep Setup.
              </p>

              {total >= 200000 && (
                <div className="mb-5 rounded-2xl border border-emerald-500/40 bg-emerald-950/20 p-4 text-xs text-emerald-200">
                  <strong className="block text-emerald-300">
                    High-Ticket Build Detected ({formatPrice(total)}) — 0% Fee Rail Recommended
                  </strong>
                  <span className="mt-1 block text-zinc-300">
                    For builds ₹2,00,000+, we recommend <strong>NEFT / RTGS / IMPS or Zero-Fee UPI</strong> instead of credit cards (Razorpay also enforces a ₹5,00,000 per-transaction limit and deducts non-refundable gateway fees).
                  </span>
                </div>
              )}

              <div className="space-y-4">
                {/* Option 1: 0%-Fee NEFT / RTGS / IMPS / UPI */}
                <label
                  className={`flex cursor-pointer flex-col rounded-2xl border p-5 transition ${
                    paymentMethod === "bank_upi"
                      ? "border-emerald-500 bg-emerald-950/15 shadow-[0_0_20px_rgba(16,185,129,0.18)]"
                      : "border-zinc-800 bg-black/20 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank_upi"
                        checked={paymentMethod === "bank_upi"}
                        onChange={() => setPaymentMethod("bank_upi")}
                        className="h-4 w-4 accent-emerald-500"
                      />
                      <span className="text-sm sm:text-base font-bold text-white">
                        NEFT / RTGS / IMPS Bank Transfer or Zero-Fee UPI
                      </span>
                    </div>
                    <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      {total >= 200000 ? "Recommended (₹2L+ Build) • 0% Fee" : "0% Gateway Fee"}
                    </span>
                  </div>

                  <p className="mt-2 pl-7 text-xs text-zinc-400">
                    Ideal for ₹2,00,000+ custom workstations &amp; flagship rigs. No ₹5,00,000 gateway cap and zero card processing surcharge.
                  </p>

                  {paymentMethod === "bank_upi" && (
                    <div className="mt-3 ml-7 space-y-2.5 rounded-xl border border-emerald-500/30 bg-black/60 p-3.5 text-xs">
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-[11px] text-zinc-300">
                        <div>
                          <span className="text-zinc-500">Beneficiary:</span>{" "}
                          <strong className="text-white">Zen PCs Hardware Lab</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500">UPI ID (0% Fee):</span>{" "}
                          <strong className="text-emerald-400">zenpcs@hdfcbank</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500">Account / IFSC:</span>{" "}
                          <strong className="text-white">NEFT/RTGS/IMPS Confirmed on Order</strong>
                        </div>
                        <div>
                          <span className="text-zinc-500">Amount Due:</span>{" "}
                          <strong className="text-white">{formatPrice(total)}</strong>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={bankUtrRef}
                        onChange={(e) => setBankUtrRef(e.target.value)}
                        placeholder="Optional: Paste UTR / UPI Reference ID if already transferred"
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-[11px] text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
                      />
                    </div>
                  )}
                </label>

                {/* Option 2: Razorpay Card & Bank Transfer Payment */}
                <label
                  className={`flex cursor-pointer flex-col rounded-2xl border p-5 transition ${
                    paymentMethod === "online"
                      ? "border-red-600 bg-black/60 shadow-[0_0_20px_rgba(220,38,38,0.2)]"
                      : "border-zinc-800 bg-black/20 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={paymentMethod === "online"}
                        onChange={() => setPaymentMethod("online")}
                        className="h-4 w-4 accent-red-600"
                      />
                      <span className="text-sm sm:text-base font-bold text-white">
                        Credit Card / Debit Card / Net Banking (Razorpay)
                      </span>
                    </div>
                    <span className="rounded-full border border-amber-600/40 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-400">
                      Card & Netbanking Test Mode
                    </span>
                  </div>

                  <p className="mt-2 pl-7 text-xs text-zinc-400">
                    Pay securely using <strong>Credit Cards</strong> (Visa, MasterCard, RuPay), <strong>Debit Cards</strong>, or <strong>Direct Bank Transfer / Net Banking</strong> (SBI, HDFC, ICICI, Axis & 50+ banks) via Razorpay.
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 pl-7 text-[10px] text-zinc-300">
                    <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-medium">💳 Visa</span>
                    <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-medium">💳 MasterCard</span>
                    <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-medium">💳 RuPay Debit/Credit</span>
                    <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-medium">🏦 Direct Bank Transfer</span>
                  </div>

                  {total > 500000 && paymentMethod === "online" && (
                    <p className="mt-3 pl-7 text-xs text-amber-400/90">
                      ℹ️ Gateway Limit: Razorpay enforces a ₹5,00,000 per-transaction limit (test authorization caps at ₹5,00,000). Use <strong>NEFT / RTGS / IMPS</strong> above for full single-transfer settlement of {formatPrice(total)}.
                    </p>
                  )}

                  <p className="mt-2 pl-7 text-[11px] text-zinc-500">
                    Note: Non-refundable Razorpay gateway processing fees (~2.36% incl. GST) are never refunded if an exception cancellation is approved.
                  </p>
                </label>

                {/* Option 2: Cash on Delivery / Pay on Installation */}
                <label
                  className={`flex cursor-pointer flex-col rounded-2xl border p-5 transition ${
                    paymentMethod === "cod"
                      ? "border-red-600 bg-black/60 shadow-[0_0_20px_rgba(220,38,38,0.2)]"
                      : "border-zinc-800 bg-black/20 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="h-4 w-4 accent-red-600"
                      />
                      <span className="text-sm sm:text-base font-bold text-white">
                        Doorstep Technician Setup & Pay on Delivery
                      </span>
                    </div>
                    <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-0.5 text-[10px] font-semibold text-gray-300">
                      White-Glove Service
                    </span>
                  </div>
                  <p className="mt-2 pl-7 text-xs text-zinc-400">
                    No payment is required right now. Our certified technician will deliver, assemble, and bench-test your PC at your doorstep — you can pay them directly via Card POS terminal, direct bank transfer, or cash.
                  </p>
                </label>
              </div>
            </div>

            {/* Policy & Terms Reminder */}
            <p className="text-[11px] text-zinc-500 text-center leading-relaxed">
              By placing your order, you acknowledge that all sales are final with strictly no refunds (and if an exception cancellation is ever approved on a Razorpay order, non-refundable Razorpay gateway fees are deducted and not refunded). Standalone component warranties are serviced directly by the manufacturer / brand itself (not Zen PCs).
            </p>

            {/* Place Order CTA Button */}
            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={placingOrder}
              className="w-full rounded-xl bg-red-600 py-2.5 sm:py-3.5 text-xs sm:text-sm font-black transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 shadow-xl shadow-red-950/40"
            >
              {placingOrder
                ? paymentMethod === "online"
                  ? "Opening Secure Razorpay Gateway..."
                  : paymentMethod === "bank_upi"
                  ? "Confirming Zero-Fee Bank / UPI Order..."
                  : "Placing Order & Allocating Hardware..."
                : paymentMethod === "online"
                ? `Authorize & Pay ${formatPrice(total)} Online`
                : paymentMethod === "bank_upi"
                ? `Confirm Order via 0%-Fee Bank Transfer / UPI (${formatPrice(total)})`
                : "Confirm Order with Doorstep Setup (Pay on Delivery)"}
            </button>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
