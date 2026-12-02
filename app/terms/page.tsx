// app/terms/page.tsx
"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { FileText } from "lucide-react";

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-zinc-900 bg-gradient-to-b from-zinc-950 to-black px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-900/50 bg-red-950/30 px-3 py-1 text-xs font-semibold text-red-400 mb-3">
            <FileText size={14} className="text-red-500" />
            Legal Agreement & Terms of Service
          </div>
          <h1 className="text-2xl font-black tracking-tight sm:text-5xl text-white">
            Terms & <span className="text-red-500">Conditions</span>
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400">
            Please read these terms carefully before placing an order on Zen PCs. By accessing our platform,
            purchasing pre-built systems, or commissioning custom builds, you agree to these terms.
          </p>

          {/* Quick Sub-navigation */}
          <div className="mt-8 flex flex-wrap gap-2 text-xs">
            <Link
              href="/terms"
              className="rounded-lg bg-red-600 px-3.5 py-1.5 font-medium text-white shadow-sm"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/warranty-rma"
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition"
            >
              Warranty & RMA Policy
            </Link>
            <Link
              href="/privacy"
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Terms Body */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8 space-y-6 sm:space-y-10">
        {/* Section 1: Custom Build Contract */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-8 space-y-3 sm:space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">1.</span>
            <span>Bespoke Build-to-Order &amp; BYOP Eligibility Contract</span>
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            All personal computers purchased through Zen PCs—including Custom Builder configurations and
            pre-configured Ready PCs—are custom assembled and calibrated upon order confirmation. For{" "}
            <strong>Bring Your Own Parts (BYOP)</strong> requests, our engineering team first reviews your
            submitted parts list for compatibility and eligibility. Customers may only ship or drop off parts at an
            authorized Zen PCs hub after receiving <strong>Approved – Waiting for Parts</strong> confirmation, after
            which assembly payment and return shipping details are finalized through Checkout and tracked in Orders.
          </p>
        </div>

        {/* Section 2: Strict No-Return & No-Refund Policy */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-8 space-y-3 sm:space-y-4">
          <h2 className="text-base sm:text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">2.</span>
            <span>No Returns &amp; No Refunds Policy (All Sales Final)</span>
          </h2>
          <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-4 text-xs text-red-300 space-y-2">
            <p className="font-semibold text-red-400">Strict All-Sales-Final Policy:</p>
            <p className="leading-relaxed">
              Due to the bespoke nature of custom PC hardware and serialized OEM warranty registrations,{" "}
              <strong>Zen PCs operates under a strict NO RETURNS and NO CASH REFUNDS policy</strong> across Ready PCs,
              Custom Builds, BYOP assembly fees (once parts are received/bench-tested), and standalone Components.
            </p>
            <p className="leading-relaxed text-zinc-400">
              Defective or non-functional hardware is covered by the applicable warranty tier: our{" "}
              <strong>3-Year System Warranty</strong> (Ready PCs &amp; Custom Builds),{" "}
              <strong>1-Year BYOP Assembly Warranty</strong> (BYOP labor/wiring), or{" "}
              <strong>Direct Brand/Manufacturer Warranty</strong> (standalone Components).
            </p>
            <p className="leading-relaxed text-amber-300/90">
              <strong>Non-Refundable Gateway Processing Fees (Razorpay):</strong> If an exceptional cancellation or refund is ever approved on an online Razorpay transaction, Razorpay retains its transaction fee (~2.36% incl. 18% GST). Zen PCs does not refund gateway-deducted amounts—any approved refund is issued net of non-refundable gateway fees. For high-ticket orders (₹2,00,000+), we recommend 0%-fee NEFT / RTGS / IMPS bank transfers or UPI.
            </p>
          </div>
        </div>

        {/* Section 3: 3-Year Warranty & Service Terms */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">3.</span>
            <span>3-Year Warranty & 3 Free Services Terms</span>
          </h2>
          <ul className="text-xs text-zinc-300 space-y-2.5 list-disc pl-5 leading-relaxed">
            <li>
              <strong>3-Year System Warranty: </strong> Zen PCs provides three (3) years of diagnostic
              support, labor-free component replacements, and technical troubleshooting from the date of
              delivery.
            </li>
            <li>
              <strong>3 Free Annual Maintenance Sessions (Store Builds): </strong> Every full custom build or Ready PC includes three (3) free
              deep-cleaning and thermal repaste sessions during the 3-year warranty period.
            </li>
            <li>
              <strong>Bring Your Own Parts (BYOP) Assembly Warranty: </strong> Customer-supplied hardware assembled under our BYOP service strictly <strong>Includes 1-Year Comprehensive Assembly Warranty</strong> covering physical assembly, cable routing, thermal compound application, and BIOS validation. Customer-provided components retain their original OEM manufacturer warranties.
            </li>
            <li>
              <strong>BYOP Service Allocation (Only 1 Service Free): </strong> BYOP orders include <strong>only one (1) complimentary service session</strong> (deep-cleaning, dust extraction, and thermal checkup) valid within the 1-year coverage window. All unclaimed services expire upon conclusion of the 1-year term.
            </li>
            <li>
              <strong>Standalone Components Store Policy (Warranty Up to Brand &amp; No Refunds): </strong> For individual components purchased separately from our Components store (e.g. standalone graphics cards, power supplies, CPUs, RAM kits, SSDs, coolers, cases, or thermal paste), the warranty is provided directly by the brand/manufacturer itself through their authorized service centers across India—<strong>not by Zen PCs</strong>. All individual component sales are strictly final with <strong>no returns and no refunds</strong>.
            </li>
            <li>
              <strong>Customer Logistics Obligation: </strong> While all technician labor, thermal paste, and
              cleaning consumables are 100% free of charge, all two-way courier shipping and transit
              insurance fees to and from the Zen workshop are the sole responsibility of the customer.
            </li>
            <li>
              <strong>Voiding Conditions: </strong> Physical drops, liquid spills, tampering with component
              serial numbers, unauthorized VBIOS/BIOS flashes, or crypto-mining electrical degradation void
              warranty eligibility.
            </li>
          </ul>
        </div>

        {/* Section 4: Payment Terms (Online & COD) */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">4.</span>
            <span>Payment Options & Authorization</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <h4 className="font-semibold text-white">Online Gateway (Razorpay)</h4>
              <p className="text-zinc-400 leading-relaxed">
                Online orders are processed securely via Razorpay with HMAC-SHA256 verification (single-transaction gateway limit ₹5,00,000). If an exceptional cancellation or refund is ever approved on a Razorpay order, non-refundable Razorpay processing fees (~2.36% incl. GST) are deducted and never refunded.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <h4 className="font-semibold text-white">NEFT / RTGS / IMPS / Zero-Fee UPI (₹2L+ Builds)</h4>
              <p className="text-zinc-400 leading-relaxed">
                For high-ticket custom workstations and flagship PCs (₹2,00,000+), we recommend 0%-fee NEFT/RTGS/IMPS bank transfers or UPI instead of credit cards, avoiding gateway transaction limits and non-refundable card fees.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <h4 className="font-semibold text-white">Cash on Delivery / Pay on Setup</h4>
              <p className="text-zinc-400 leading-relaxed">
                COD orders are confirmed via phone audit. Payment is collected in full upon delivery and
                initial boot verification by our delivery technician prior to handing over possession.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Shipping, Transit & Delivery */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">5.</span>
            <span>Insured Transit & Delivery Acceptance</span>
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            All shipments are packed in heavy-duty double-corrugated crates with custom expanding foam cushions
            around internal graphics cards. Customers are required to record an unbroken unboxing video. In the
            rare event of physical transit damage, notification must be submitted within 24 hours of delivery
            with video evidence to initiate expedited insurer claims.
          </p>
        </div>

        {/* Section 6: Limitation of Liability */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-red-500">6.</span>
            <span>Limitation of Liability</span>
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Zen PCs is not liable for indirect, incidental, or consequential damages resulting from system
            downtime, loss of personal data, or third-party software updates. Customers are solely responsible
            for maintaining external backups of critical data prior to submitting systems for maintenance or RMA.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
