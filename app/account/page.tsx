// app/account/page.tsx
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { useFeedback } from "@/context/FeedbackContext";
import Link from "next/link";
import {
  User,
  ShieldCheck,
  Package,
  ShoppingBag,
  Camera,
  ArrowRight,
  Check,
  Sparkles,
  Mail,
  Lock,
  Headphones,
  Sliders,
  ExternalLink,
  MapPin,
  Plus,
  Edit3,
  Trash2,
  Building2,
  Home,
  Compass,
  AlertCircle,
  CheckCircle2,
  Phone,
  MessageSquare,
} from "lucide-react";
import { getLatestAdminReply, getLatestMessagePreview } from "@/lib/support-chat";
import {
  AddressData,
  INDIAN_STATES,
  INITIAL_ADDRESS,
  validateAddress,
  formatDeliveryAddress,
  getSavedAddress,
  saveAddressToStorage,
  clearSavedAddress,
} from "@/lib/address";

const supabase = createClient();

interface Profile {
  full_name: string | null;
  avatar_url: string | null;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface AccountTicket {
  id: number;
  name: string;
  category: string;
  message: string;
  status: string;
  created_at: string;
}

interface AccountByopSubmission {
  id: number;
  status: string;
  total_fee: number | null;
  created_at: string;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function AccountPage() {
  const { user, loading: authLoading, signOut, signInWithGoogle, isAdmin } = useAuth();
  const { showToast, confirmAction } = useFeedback();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // ----- Saved Delivery Address State -----
  const [savedAddress, setSavedAddress] = useState<AddressData | null>(null);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressForm, setAddressForm] = useState<AddressData>(INITIAL_ADDRESS);
  const [addressError, setAddressError] = useState<string | null>(null);
  const [addressSaveSuccess, setAddressSaveSuccess] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [myTickets, setMyTickets] = useState<AccountTicket[]>([]);
  const [myByopRequests, setMyByopRequests] = useState<AccountByopSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  // ----- Email/password sign-in state -----
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      Promise.resolve().then(() => setLoading(false));
      return;
    }

    async function loadData() {
      // 1. Fetch Profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("full_name, avatar_url")
        .eq("id", user!.id)
        .maybeSingle();

      if (profileData) {
        setProfile(profileData);
        setNameInput(profileData.full_name ?? "");
      } else {
        setProfile({ full_name: null, avatar_url: null });
      }

      // 2. Fetch Cart
      const { data: cartData } = await supabase
        .from("cart_items")
        .select("id, name, price, quantity")
        .order("added_at", { ascending: true });

      setCartItems((cartData ?? []) as CartItem[]);

      // 2b. Fetch Support Tickets for this user
      if (user!.email) {
        const { data: ticketData } = await supabase
          .from("support_tickets")
          .select("id, name, category, message, status, created_at")
          .eq("email", user!.email)
          .order("created_at", { ascending: false })
          .limit(5);

        setMyTickets((ticketData ?? []) as AccountTicket[]);
      }

      // 2c. Fetch BYOP Requests for this user
      const { data: byopData } = await supabase
        .from("custom_build_submissions")
        .select("id, status, total_fee, created_at")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false })
        .limit(4);

      setMyByopRequests((byopData ?? []) as AccountByopSubmission[]);

      // 3. Load Saved Address (LocalStorage priority + fallback to most recent order)
      const cached = getSavedAddress(user!.id);
      if (cached) {
        setSavedAddress(cached);
        setAddressForm(cached);
      } else {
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
              fullName: lastOrder.customer_name || profileData?.full_name || "",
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
            setAddressForm(fallbackAddr);
            saveAddressToStorage(user!.id, fallbackAddr);
          }
        }
      }

      setLoading(false);
    }

    loadData();
  }, [user, authLoading]);

  async function handleSaveName() {
    if (!user) return;
    setSavingName(true);
    setSaveSuccess(false);

    const { error } = await supabase
      .from("profiles")
      .upsert({ id: user.id, full_name: nameInput, updated_at: new Date().toISOString() });

    setSavingName(false);

    if (error) {
      showToast("Couldn't save name: " + error.message, "error");
      return;
    }

    setProfile((prev) => ({ ...(prev ?? { avatar_url: null }), full_name: nameInput }));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  }

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!user) return;
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);

    const filePath = `${user.id}/${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      setUploadingAvatar(false);
      showToast("Couldn't upload picture: " + uploadError.message, "error");
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    const avatarUrl = publicUrlData.publicUrl;

    const { error: updateError } = await supabase
      .from("profiles")
      .upsert({ id: user.id, avatar_url: avatarUrl, updated_at: new Date().toISOString() });

    setUploadingAvatar(false);

    if (updateError) {
      showToast("Couldn't save picture: " + updateError.message, "error");
      return;
    }

    setProfile((prev) => ({ ...(prev ?? { full_name: null }), avatar_url: avatarUrl }));
  }

  function handleSaveAddress() {
    if (!user) return;
    const val = validateAddress(addressForm);
    if (!val.isValid) {
      setAddressError(val.error);
      return;
    }

    setAddressError(null);
    saveAddressToStorage(user.id, addressForm);
    setSavedAddress({ ...addressForm });
    setIsEditingAddress(false);
    setAddressSaveSuccess(true);
    setTimeout(() => setAddressSaveSuccess(false), 3500);
  }

  async function handleClearAddress() {
    if (!user) return;
    const ok = await confirmAction({
      title: "Remove Saved Address",
      message: "Are you sure you want to remove your saved delivery address?",
      confirmLabel: "Remove",
      dangerous: true,
    });
    if (ok) {
      clearSavedAddress(user.id);
      setSavedAddress(null);
      setAddressForm({ ...INITIAL_ADDRESS, fullName: profile?.full_name || "" });
      setIsEditingAddress(false);
      showToast("Saved delivery address removed.", "info");
    }
  }

  async function handleEmailAuth() {
    setAuthError(null);
    setAuthMessage(null);

    if (!email.trim() || !password.trim()) {
      setAuthError("Enter both your email and password.");
      return;
    }

    setAuthSubmitting(true);

    if (authMode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      setAuthSubmitting(false);

      if (error) {
        setAuthError(error.message);
        return;
      }
    } else {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      setAuthSubmitting(false);

      if (error) {
        setAuthError(error.message);
        return;
      }

      setAuthMessage("Account created! Check your email to confirm, then sign in.");
      setAuthMode("signin");
    }
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* Hero Ambient Header */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-zinc-950 via-black to-black py-16">
        <div className="pointer-events-none absolute top-0 right-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.14)_0%,transparent_70%)]" />

        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-500">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Atelier Client Portal</span>
              </div>
              <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
                Personal <span className="text-red-500">Dashboard</span>
              </h1>
              <p className="mt-1 text-xs text-zinc-400">
                Manage your hardware preferences, saved delivery destination, and verified atelier profile.
              </p>
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap items-center gap-3">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-950/40 transition hover:bg-red-700"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin Panel
                </Link>
              )}

              {user && (
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition hover:border-red-500 hover:text-red-400"
                >
                  Sign Out
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        {authLoading || loading ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-zinc-800/80 bg-zinc-950/60 p-20 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-500 border-t-transparent mb-4" />
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Synchronizing Atelier Profile...
            </p>
          </div>
        ) : !user ? (
          /* Sign-in / Sign-up Luxury Box */
          <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-950 p-8 shadow-2xl">
            {/* Header / Tabs */}
            <div className="mb-6 text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-600/10 text-red-500 mb-3">
                <User className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-black text-white">
                {authMode === "signin" ? "Welcome Back" : "Join Zen PCs Atelier"}
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                {authMode === "signin"
                  ? "Access your saved builds, order pipeline, and concierge."
                  : "Create an account for personalized hardware assembly."}
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="mb-6 grid grid-cols-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signin");
                  setAuthError(null);
                  setAuthMessage(null);
                }}
                className={`rounded-lg py-2 transition ${
                  authMode === "signin"
                    ? "bg-red-600 text-white shadow"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setAuthError(null);
                  setAuthMessage(null);
                }}
                className={`rounded-lg py-2 transition ${
                  authMode === "signup"
                    ? "bg-red-600 text-white shadow"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Email Form */}
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <Mail className="h-3.5 w-3.5 text-zinc-500" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@battlestation.com"
                  className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 shadow-inner outline-none transition focus:border-red-500"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <Lock className="h-3.5 w-3.5 text-zinc-500" />
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-3 text-xs text-white placeholder-zinc-600 shadow-inner outline-none transition focus:border-red-500"
                />
              </div>

              {authError && (
                <div className="rounded-xl border border-red-500/30 bg-red-950/40 p-3 text-xs text-red-300">
                  {authError}
                </div>
              )}
              {authMessage && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-3 text-xs text-emerald-300">
                  {authMessage}
                </div>
              )}

              <button
                type="button"
                onClick={handleEmailAuth}
                disabled={authSubmitting}
                className="w-full rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-950/50 transition hover:bg-red-700 disabled:opacity-60"
              >
                {authSubmitting
                  ? "Authenticating…"
                  : authMode === "signin"
                  ? "Sign In to Account"
                  : "Register New Account"}
              </button>

              <div className="flex items-center gap-3 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                <div className="h-px flex-1 bg-zinc-800" />
                Secure Single Sign-On
                <div className="h-px flex-1 bg-zinc-800" />
              </div>

              <button
                type="button"
                onClick={signInWithGoogle}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/80 py-3 text-xs font-bold text-white transition hover:border-zinc-700 hover:bg-zinc-900"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                  />
                </svg>
                Continue with Google
              </button>
            </div>
          </div>
        ) : (
          /* Signed In Client Dashboard View */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 7 Columns: Profile Identity Card & Saved Delivery Address Card */}
            <div className="space-y-6 lg:col-span-7">
              {/* Profile Card */}
              <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 sm:p-8 shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-5 mb-6">
                  <h2 className="flex items-center gap-2.5 text-base font-bold text-white">
                    <User className="h-4 w-4 text-red-500" />
                    Identity & Security
                  </h2>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Verified Member
                  </span>
                </div>

                {/* Avatar & Email Block */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative group h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900 shadow-md">
                    {profile?.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={profile.avatar_url}
                        alt="Profile avatar"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xl font-black text-red-500">
                        {user.email?.[0]?.toUpperCase() ?? "Z"}
                      </div>
                    )}

                    {/* Camera upload overlay */}
                    <label className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/60 opacity-0 backdrop-blur-xs transition group-hover:opacity-100">
                      <Camera className="h-5 w-5 text-white" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarUpload}
                        disabled={uploadingAvatar}
                      />
                    </label>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">
                        {profile?.full_name || "Zen Enthusiast"}
                      </span>
                      {isAdmin && (
                        <span className="rounded bg-red-600/20 px-1.5 py-0.5 text-[10px] font-bold text-red-400 border border-red-500/30">
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400 font-mono">{user.email}</p>
                    <label className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 cursor-pointer">
                      <Camera className="h-3 w-3" />
                      <span>{uploadingAvatar ? "Uploading photo…" : "Update Profile Photo"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarUpload}
                        disabled={uploadingAvatar}
                      />
                    </label>
                  </div>
                </div>

                {/* Edit Display Name */}
                <div className="mt-8 border-t border-zinc-800/80 pt-6">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Display Name
                  </label>
                  <div className="flex gap-2.5">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Enter your name or gamer handle"
                      className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 shadow-inner outline-none focus:border-red-500"
                    />
                    <button
                      type="button"
                      onClick={handleSaveName}
                      disabled={savingName}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-60 shadow-md shadow-red-950/40"
                    >
                      {savingName ? (
                        "Saving…"
                      ) : saveSuccess ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Saved
                        </>
                      ) : (
                        "Save"
                      )}
                    </button>
                  </div>
                </div>

                {/* Atelier Security Guarantee Note */}
                <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 text-xs text-zinc-400">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
                  <span className="leading-relaxed">
                    All hardware reservations and custom configuration designs are securely
                    associated with your verified credentials.
                  </span>
                </div>
              </div>

              {/* Saved Delivery Address Card */}
              <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 sm:p-8 shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-6">
                  <div>
                    <h2 className="flex items-center gap-2.5 text-base font-bold text-white">
                      <MapPin className="h-4 w-4 text-red-500" />
                      Saved Delivery Address & Destination
                    </h2>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Pre-configured shipping coordinates for 1-click checkout and insured courier delivery.
                    </p>
                  </div>

                  {!isEditingAddress && savedAddress && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAddressForm({ ...savedAddress });
                          setIsEditingAddress(true);
                          setAddressError(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-red-500 hover:text-white"
                      >
                        <Edit3 className="h-3.5 w-3.5 text-red-400" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={handleClearAddress}
                        className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-zinc-400 transition hover:border-red-500/50 hover:text-red-400"
                        title="Delete saved address"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Success Alert Banner */}
                {addressSaveSuccess && (
                  <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-3.5 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Delivery address successfully saved to your profile! You can now 1-click autofill it at checkout.</span>
                  </div>
                )}

                {/* State A: Display Saved Address Card */}
                {!isEditingAddress && savedAddress ? (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-zinc-800/80 bg-black/60 p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-white uppercase tracking-wider">
                          Primary Dispatch Destination
                        </span>
                        <span className="rounded-full border border-red-500/30 bg-red-600/10 px-2.5 py-0.5 text-[10px] font-bold text-red-400">
                          {savedAddress.addressType === "Office"
                            ? "🏢 Office / Tech Park"
                            : savedAddress.addressType === "Studio"
                            ? "🎨 Studio / Lab"
                            : "🏠 Home Residence"}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <p className="text-sm font-bold text-white">{savedAddress.fullName}</p>
                        <p className="text-zinc-400 flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-zinc-500" />
                          +91 {savedAddress.phone}
                        </p>
                        <div className="pt-2 text-zinc-300 leading-relaxed font-sans">
                          <p>{savedAddress.flatBuilding}</p>
                          <p>{savedAddress.streetArea}</p>
                          {savedAddress.landmark && (
                            <p className="text-zinc-400 text-[11px]">
                              Landmark: {savedAddress.landmark}
                            </p>
                          )}
                          <p className="font-semibold text-white pt-1">
                            {savedAddress.city}, {savedAddress.state} - {savedAddress.pincode}
                          </p>
                        </div>
                      </div>

                      {/* Formatted courier string display */}
                      <div className="mt-4 border-t border-zinc-800/80 pt-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          Standardized Courier Dispatch Label:
                        </span>
                        <p className="mt-1 font-mono text-[11px] text-zinc-400">
                          {formatDeliveryAddress(savedAddress)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                      <span className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-semibold">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Enabled for instant 1-click checkout
                      </span>
                      <Link
                        href="/checkout"
                        className="font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
                      >
                        Go to Checkout <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                ) : !isEditingAddress && !savedAddress ? (
                  /* State B: Empty State - No Saved Address */
                  <div className="rounded-2xl border border-dashed border-zinc-800 bg-black/30 p-8 text-center">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900 text-zinc-400 mb-3">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white">No Saved Delivery Address</h3>
                    <p className="mt-1 text-xs text-zinc-400 max-w-sm mx-auto">
                      Save your address here to enable rapid 1-click checkout and automated courier label generation for your PC orders.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setAddressForm({
                          ...INITIAL_ADDRESS,
                          fullName: profile?.full_name || "",
                        });
                        setIsEditingAddress(true);
                        setAddressError(null);
                      }}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 shadow-md shadow-red-950/40"
                    >
                      <Plus className="h-4 w-4" />
                      Add Delivery Address
                    </button>
                  </div>
                ) : (
                  /* State C: Edit / Add Form */
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                          <User className="h-3.5 w-3.5 text-zinc-500" />
                          Recipient Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={addressForm.fullName}
                          onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                          placeholder="e.g. Krishna Mittal"
                          className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-red-500"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                          <Phone className="h-3.5 w-3.5 text-zinc-500" />
                          10-Digit Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative flex items-center">
                          <span className="absolute left-3.5 text-xs font-bold text-zinc-500 select-none">
                            +91
                          </span>
                          <input
                            type="tel"
                            maxLength={10}
                            value={addressForm.phone}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, "");
                              setAddressForm({ ...addressForm, phone: val });
                            }}
                            placeholder="9876543210"
                            className="w-full rounded-xl border border-zinc-800 bg-black/90 pl-12 pr-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-red-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                        <Home className="h-3.5 w-3.5 text-zinc-500" />
                        Flat, House No., Building, Suite <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={addressForm.flatBuilding}
                        onChange={(e) => setAddressForm({ ...addressForm, flatBuilding: e.target.value })}
                        placeholder="e.g. Flat 402, Lotus Towers, Block B"
                        className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                        <Building2 className="h-3.5 w-3.5 text-zinc-500" />
                        Street, Sector, Road, Colony <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={addressForm.streetArea}
                        onChange={(e) => setAddressForm({ ...addressForm, streetArea: e.target.value })}
                        placeholder="e.g. Sector 62, Near Electronic City"
                        className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                        <Compass className="h-3.5 w-3.5 text-zinc-500" />
                        Nearby Landmark <span className="text-[10px] text-zinc-500 lowercase">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={addressForm.landmark ?? ""}
                        onChange={(e) => setAddressForm({ ...addressForm, landmark: e.target.value })}
                        placeholder="e.g. Opposite Sector 62 Metro Gate 2"
                        className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-red-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                          City / District <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                          placeholder="e.g. Noida"
                          className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-red-500"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                          State / UT <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={addressForm.state}
                          onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                          className="w-full rounded-xl border border-zinc-800 bg-black/90 px-3 py-2.5 text-xs text-white outline-none focus:border-red-500"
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
                          PIN Code <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          maxLength={6}
                          value={addressForm.pincode}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "");
                            setAddressForm({ ...addressForm, pincode: val });
                          }}
                          placeholder="e.g. 201301"
                          className="w-full rounded-xl border border-zinc-800 bg-black/90 px-4 py-2.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                        Address Type
                      </label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { key: "Home", label: "🏠 Home Residence" },
                          { key: "Office", label: "🏢 Office / Tech Park" },
                          { key: "Studio", label: "🎨 Studio / Lab" },
                        ].map((t) => (
                          <button
                            key={t.key}
                            type="button"
                            onClick={() =>
                              setAddressForm({
                                ...addressForm,
                                addressType: t.key as AddressData["addressType"],
                              })
                            }
                            className={`rounded-xl border py-2 px-3 text-xs font-bold transition ${
                              addressForm.addressType === t.key
                                ? "border-red-600 bg-red-600/10 text-white shadow-sm"
                                : "border-zinc-800 bg-black/40 text-zinc-400 hover:border-zinc-700"
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Preview */}
                    {(addressForm.flatBuilding || addressForm.city || addressForm.pincode) && (
                      <div className="rounded-xl border border-zinc-800/80 bg-black/50 p-3 text-xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          Label Preview:
                        </span>
                        <p className="mt-0.5 font-mono text-[11px] text-zinc-300">
                          {formatDeliveryAddress(addressForm)}
                        </p>
                      </div>
                    )}

                    {addressError && (
                      <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-300">
                        <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                        <span>{addressError}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleSaveAddress}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 shadow-md shadow-red-950/40"
                      >
                        <Check className="h-4 w-4" />
                        Save Address to Profile
                      </button>

                      {savedAddress && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditingAddress(false);
                            setAddressError(null);
                          }}
                          className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-400 hover:text-white"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 Columns: Hub Cards (Orders, Cart & Concierge) */}
            <div className="space-y-6 lg:col-span-5">
              {/* Order Tracking Quick Hub */}
              <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                    <Package className="h-4 w-4 text-red-500" />
                    Build & Order Tracking
                  </h3>
                  <Link
                    href="/orders"
                    className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    View All <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  Track the 5-stage cleanroom assembly, 48-hour thermal stress tests, and courier transit.
                </p>

                <Link
                  href="/orders"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 py-2.5 text-xs font-bold text-white transition hover:border-red-500 hover:text-white"
                >
                  <Package className="h-3.5 w-3.5 text-red-400" />
                  Launch Live Order Tracker
                </Link>
              </div>

              {/* Cart Summary Card */}
              <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                    <ShoppingBag className="h-4 w-4 text-red-500" />
                    Active Cart
                  </h3>
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-bold text-zinc-300">
                    {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                {cartItems.length === 0 ? (
                  <div className="py-6 text-center text-xs text-zinc-500">
                    Your cart is currently empty.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cartItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="truncate pr-2 text-zinc-300 font-medium">
                          {item.name} <span className="text-zinc-500">×{item.quantity}</span>
                        </span>
                        <span className="shrink-0 font-bold text-white">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                    {cartItems.length > 3 && (
                      <p className="text-[10px] text-zinc-500 italic">
                        +{cartItems.length - 3} more items in cart...
                      </p>
                    )}

                    <div className="border-t border-zinc-800/80 pt-3 flex justify-between items-baseline">
                      <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                        Subtotal:
                      </span>
                      <span className="text-base font-black text-red-500">
                        {formatPrice(cartTotal)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex gap-2">
                  <Link
                    href="/cart"
                    className="flex-1 rounded-xl bg-red-600 py-2.5 text-center text-xs font-bold text-white transition hover:bg-red-700 shadow-md shadow-red-950/40"
                  >
                    View Full Cart
                  </Link>
                  <Link
                    href="/pc-builder"
                    className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2.5 text-center text-xs font-bold text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                  >
                    <Sliders className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Support Tickets & Admin Replies Card */}
              <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                    <MessageSquare className="h-4 w-4 text-red-500" />
                    My Support Tickets
                  </h3>
                  <Link
                    href="/support/tickets"
                    className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    Open Chat <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                {myTickets.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-2">
                    No support tickets raised yet. Need help? Open a ticket anytime.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {myTickets.slice(0, 3).map((t) => {
                      const adminReply = getLatestAdminReply(t.message, t.name, t.created_at);
                      const preview = getLatestMessagePreview(t.message, t.name, t.created_at);
                      return (
                        <Link
                          key={t.id}
                          href="/support/tickets"
                          className="block rounded-xl border border-zinc-800/80 bg-black/50 p-3 transition hover:border-red-500/40"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white">
                              Ticket #{t.id}
                            </span>
                            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-300">
                              {t.status.replace("_", " ")}
                            </span>
                          </div>
                          {adminReply ? (
                            <p className="mt-1.5 text-[11px] text-emerald-300 line-clamp-2">
                              <strong>Admin Reply:</strong> {adminReply.text}
                            </p>
                          ) : (
                            <p className="mt-1.5 text-[11px] text-zinc-400 line-clamp-1">
                              {preview} <span className="text-amber-400">(Awaiting reply)</span>
                            </p>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}

                <div className="mt-4 flex gap-2">
                  <Link
                    href="/support/tickets"
                    className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/80 py-2.5 text-center text-xs font-bold text-white transition hover:border-red-500"
                  >
                    Open Support Chat Box
                  </Link>
                  <Link
                    href="/support"
                    className="rounded-xl bg-red-600 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-red-700"
                  >
                    + New
                  </Link>
                </div>
              </div>

              {/* My BYOP Build Requests Card */}
              <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                    <Sliders className="h-4 w-4 text-red-500" />
                    My BYOP Build Requests
                  </h3>
                  <Link
                    href="/bring-your-parts/requests"
                    className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    Track All <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                {myByopRequests.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-2">
                    No Bring Your Own Parts requests yet. Submit your parts list for eligibility review.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {myByopRequests.slice(0, 3).map((sub) => (
                      <Link
                        key={sub.id}
                        href="/bring-your-parts/requests"
                        className="block rounded-xl border border-zinc-800/80 bg-black/50 p-3 transition hover:border-red-500/40"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white">
                            BYOP Request #{sub.id}
                          </span>
                          <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-300">
                            {sub.status}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11px] text-zinc-400">
                          Fee: ₹{(sub.total_fee ?? 5000).toLocaleString("en-IN")} •{" "}
                          {new Date(sub.created_at).toLocaleDateString("en-IN")}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex gap-2">
                  <Link
                    href="/bring-your-parts/requests"
                    className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/80 py-2.5 text-center text-xs font-bold text-white transition hover:border-red-500"
                  >
                    Open BYOP Tracker
                  </Link>
                  <Link
                    href="/bring-your-parts"
                    className="rounded-xl bg-red-600 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-red-700"
                  >
                    + New
                  </Link>
                </div>
              </div>

              {/* VIP Concierge Card */}
              <div className="rounded-3xl border border-zinc-800/90 bg-zinc-950 p-6 shadow-xl">
                <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-3 mb-3 text-xs font-bold uppercase tracking-wider text-white">
                  <Headphones className="h-4 w-4 text-red-500" />
                  VIP Hardware Concierge
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Direct engineer assistance for custom watercooling loops, corporate workstations, or delivery questions.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-800/60 pt-3 text-xs">
                  <span className="text-zinc-500 font-mono text-[11px]">krishnamittal0409@gmail.com</span>
                  <Link
                    href="/support"
                    className="font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    Open Ticket <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
