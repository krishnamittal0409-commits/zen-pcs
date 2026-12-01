// app/privacy/page.tsx
"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import {
  Lock,
  Shield,
  EyeOff,
  Database,
} from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-zinc-900 bg-gradient-to-b from-zinc-950 to-black px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-900/50 bg-red-950/30 px-3 py-1 text-xs font-semibold text-red-400 mb-3">
            <Lock size={14} className="text-red-500" />
            Data Protection & User Privacy
          </div>
          <h1 className="text-2xl font-black tracking-tight sm:text-5xl text-white">
            Privacy <span className="text-red-500">Policy</span>
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400">
            At Zen PCs, we respect customer privacy and implement database-level security to protect your
            identity. Learn how we handle authentication, transactions, and personal information.
          </p>

          {/* Quick Sub-navigation */}
          <div className="mt-8 flex flex-wrap gap-2 text-xs">
            <Link
              href="/privacy"
              className="rounded-lg bg-red-600 px-3.5 py-1.5 font-medium text-white shadow-sm"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/warranty-rma"
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition"
            >
              Warranty & RMA Policy
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Privacy Pillars */}
      <section className="border-b border-zinc-900 bg-zinc-950/50 py-10">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500 mb-4">
                <EyeOff size={22} />
              </div>
              <h3 className="text-base font-bold text-white">Zero Password Storage</h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Authentication is handled securely via Google OAuth 2.0 PKCE. We never store, salt, or hash
                passwords on Zen PCs servers.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 mb-4">
                <Database size={22} />
              </div>
              <h3 className="text-base font-bold text-white">PostgreSQL Row-Level Security</h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Database policies ensure customer orders are cryptographically restricted so users can only ever
                query their own records.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                <Shield size={22} />
              </div>
              <h3 className="text-base font-bold text-white">PCI-DSS Tokenized Payments</h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Card numbers, CVVs, and UPI PINs are processed directly by Razorpay. Zen PCs never stores or
                handles raw banking credentials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Privacy Sections */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8 space-y-6 sm:space-y-10">
        {/* Section 1: Information We Collect */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-8 space-y-3 sm:space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">1.</span>
            <span>Information We Collect</span>
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            We only collect information necessary to fulfill hardware builds, process payments, provide support,
            and ensure reliable shipping across India:
          </p>
          <ul className="text-xs text-zinc-400 space-y-2 list-disc pl-5">
            <li>
              <strong>Identity &amp; Contact: </strong> Full name, verified email address (via Google OAuth 2.0),
              profile avatar, and customer contact phone number.
            </li>
            <li>
              <strong>Delivery Logistics: </strong> Complete physical delivery address, city, state, and pin
              code for insured courier dispatch (optionally saved in your profile for 1-click checkout).
            </li>
            <li>
              <strong>Build, BYOP &amp; Order History: </strong> Saved custom component selections, BYOP submitted
              hardware lists &amp; OS choices, serialized component tracking, and tax invoices.
            </li>
            <li>
              <strong>Support Tickets &amp; Chat Threads: </strong> Support inquiries, order references, ticket
              messages, and engineer replies stored in our ticket system for diagnostics and RMA tracking.
            </li>
            <li>
              <strong>Technical Telemetry: </strong> Anonymous device type and browser version to optimize our
              Progressive Web App (PWA) cache.
            </li>
          </ul>
        </div>

        {/* Section 2: How We Use Your Data */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-8 space-y-3 sm:space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">2.</span>
            <span>How Your Data Is Used</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-1.5">
              <h4 className="font-semibold text-white">Order Assembly &amp; BYOP Review</h4>
              <p className="text-zinc-400 leading-relaxed">
                To verify BYOP parts compatibility before shipment, cross-check socket compatibility, allocate
                stock, and generate courier shipping labels.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-1.5">
              <h4 className="font-semibold text-white">Warranty, Services &amp; Support Verification</h4>
              <p className="text-zinc-400 leading-relaxed">
                To validate your 3-Year System Warranty (3 free services), 1-Year BYOP Assembly Warranty (1 free
                service), brand-direct component invoices, and support ticket conversations.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-1.5">
              <h4 className="font-semibold text-white">Payment Fraud Prevention</h4>
              <p className="text-zinc-400 leading-relaxed">
                To compute HMAC-SHA256 signature verification and prevent unauthorized chargebacks or checkout
                tampering.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-1.5">
              <h4 className="font-semibold text-white">No Third-Party Ad Selling</h4>
              <p className="text-zinc-400 leading-relaxed">
                We strictly never sell, rent, or trade your personal contact details to third-party marketing
                networks or ad brokers.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Data Security & Row-Level Security */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">3.</span>
            <span>Database Security & Access Isolation</span>
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Our PostgreSQL database operates with <strong>Row-Level Security (RLS)</strong> enabled on all
            customer-facing tables. Customer records are tagged with authenticated user UUIDs. The database
            engine enforces that queries only return data where <code className="text-red-400 font-mono text-[11px]">auth.uid() = user_id</code>,
            preventing unauthorized cross-tenant data access even in the event of an API scraping attempt.
          </p>
        </div>

        {/* Section 4: Cookies & PWA Storage */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-8 space-y-3 sm:space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">4.</span>
            <span>Cookies, Local Storage &amp; Service Worker Caching</span>
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Zen PCs uses secure, HTTP-only authentication session cookies managed via Supabase SSR to keep you
            logged in, and optional browser <code className="text-red-400 font-mono text-[11px]">localStorage</code>{" "}
            for your saved delivery address (which you can clear anytime from your Profile). Our Progressive Web App
            service worker (<code className="text-red-400 font-mono text-[11px]">sw.js</code>) caches static UI
            assets locally in your browser for fast page loads.
          </p>
        </div>

        {/* Section 5: Data Rights & Contact */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">5.</span>
            <span>Your Rights & Account Deletion</span>
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            You may request a complete export or permanent deletion of your profile and delivery address by
            contacting our privacy desk at <span className="text-white font-medium">privacy@zenpcs.com</span>.
            Upon verification, your profile data will be permanently wiped from our database within 48 hours,
            with only mandatory tax invoices retained as required by Indian commercial law.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
