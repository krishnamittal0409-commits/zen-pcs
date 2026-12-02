// app/warranty-rma/page.tsx
"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import {
  ShieldCheck,
  Wrench,
  Truck,
  Ban,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function WarrantyRmaPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-zinc-900 bg-gradient-to-b from-zinc-950 to-black px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-900/50 bg-red-950/30 px-3 py-1 text-xs font-semibold text-red-400 mb-3">
            <ShieldCheck size={14} className="text-red-500" />
            Official Zen PCs Protection & Policy
          </div>
          <h1 className="text-2xl font-black tracking-tight sm:text-5xl text-white">
            Warranty, RMA & <span className="text-red-500">Service Policy</span>
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400">
            Every Zen PCs build is backed by our comprehensive 3-Year Warranty, complimentary maintenance
            sessions, and expedited RMA support. Review our transparent service framework below.
          </p>

          {/* Quick Sub-navigation */}
          <div className="mt-8 flex flex-wrap gap-2 text-xs">
            <Link
              href="/warranty-rma"
              className="rounded-lg bg-red-600 px-3.5 py-1.5 font-medium text-white shadow-sm"
            >
              Warranty & RMA
            </Link>
            <Link
              href="/terms"
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition"
            >
              Terms & Conditions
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

      {/* 3 Core Highlights Banner */}
      <section className="border-b border-zinc-900 bg-zinc-950/50 py-10">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* 3-Year Warranty */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500 mb-4">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-base font-bold text-white">3-Year Comprehensive Warranty</h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Full coverage on assembly craftsmanship, lifetime technical phone support, and individual
                OEM component warranties (up to 3–10 years).
              </p>
            </div>

            {/* 3 Free Services */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 mb-4">
                <Wrench size={22} />
              </div>
              <h3 className="text-base font-bold text-white">3 Complimentary Services</h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Enjoy 3 free comprehensive maintenance and deep-cleaning tune-ups across your 3-year tenure.
                Labor is 100% free; shipping is borne by the customer. Unclaimed service sessions expire upon conclusion of the 3-year warranty term.
              </p>
            </div>

            {/* No Returns Policy */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-500 mb-4">
                <Ban size={22} />
              </div>
              <h3 className="text-base font-bold text-white">Strict No-Return Policy</h3>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                All sales are final once built and dispatched. Damaged or defective components are expedited
                under warranty replacement (RMA), not cash refund.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="mx-auto max-w-5xl px-6 py-14 lg:px-8 space-y-12">
        {/* Section 1: 3-Year Warranty Details */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600/20 text-xs font-bold text-red-500">
              01
            </span>
            <h2 className="text-xl font-bold text-white">3-Year Comprehensive Warranty Terms</h2>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Every Zen PCs custom build and pre-configured system is guaranteed against assembly defects,
            hardware failure under standard operating conditions, and thermal degradation for three (3) full
            years from the date of confirmed delivery.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <CheckCircle2 size={15} />
                <span>What Is Covered</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4">
                <li>Manufacturing hardware defects in CPU, GPU, Motherboard, RAM, PSU, and SSD.</li>
                <li>Zero-labor diagnostic troubleshooting by certified Zen technicians.</li>
                <li>Internal AIO cooler leaks or pump failures (under manufacturer warranty).</li>
                <li>Cable routing integrity and BIOS/firmware update assistance.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-red-400">
                <AlertCircle size={15} />
                <span>What Is Excluded</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4">
                <li>Accidental physical drops, liquid spills, or external electrical surges.</li>
                <li>Unauthorized BIOS flash modifications or extreme voltage overclocking.</li>
                <li>Removal or tampering of original OEM component serial number stickers.</li>
                <li>Software malware, third-party OS corruption, or cryptocurrency mining abuse.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 2: 3 Free Maintenance Services Policy */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-500">
              02
            </span>
            <h2 className="text-xl font-bold text-white">3 Free Services (Tune-Up & Deep Clean)</h2>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            High-performance hardware requires regular thermal maintenance to sustain peak frame rates. Every
            purchased PC qualifies for three (3) free servicing sessions within the 3-year warranty window.
          </p>

          <div className="rounded-xl border border-zinc-800 bg-black/40 p-5 space-y-3">
            <h4 className="text-sm font-semibold text-white">Each Free Service Session Includes:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-400">
              <div className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-amber-500 mt-0.5 shrink-0" />
                <span>Deep anti-static dust extraction from radiators, fans, and GPU heatsinks.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-amber-500 mt-0.5 shrink-0" />
                <span>CPU & GPU thermal paste replacement with premium non-conductive compound.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-amber-500 mt-0.5 shrink-0" />
                <span>Internal cable re-tensioning, ARGB lighting check, and fan curve tuning.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-amber-500 mt-0.5 shrink-0" />
                <span>48-hour thermal stability and benchmark validation before return dispatch.</span>
              </div>
            </div>
          </div>

          {/* Shipping Clause Warning */}
          <div className="rounded-xl border border-amber-900/50 bg-amber-950/20 p-4 text-xs text-amber-300 flex items-start gap-3">
            <Truck size={18} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Logistics & Shipping Notice: </span>
              All technician labor, cleaning supplies, and thermal compounds are 100% free of charge. However,
              two-way insured transit, packaging, and courier shipping costs must be borne by the customer (or
              the customer may hand-deliver the rig directly to an authorized Zen workshop).
            </div>
          </div>
        </div>

        {/* Section 3: Bring Your Own Parts (BYOP) Assembly Warranty & Service Terms */}
        <div className="rounded-2xl border border-emerald-900/50 bg-emerald-950/20 p-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-400">
              03
            </span>
            <h2 className="text-xl font-bold text-white">
              Bring Your Own Parts (BYOP) — 1-Year Comprehensive Assembly Warranty
            </h2>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            For clients providing their own components through our Atelier cleanroom assembly service, Zen PCs guarantees the
            integrity, electrical safety, cable comb aesthetics, thermal paste application, and BIOS configuration under our
            dedicated <strong>1-Year Comprehensive Assembly Warranty</strong>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <ShieldCheck size={16} />
                <span>Includes 1-Year Comprehensive Assembly Warranty</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4">
                <li>Guarantees zero-defect physical installation, motherboard standoff alignment, and CPU cooler torque seating.</li>
                <li>Comprehensive cable management with comb routing and fan curve optimization.</li>
                <li>Pre-dispatch 48-hour thermal stress testing and BIOS/XMP profile calibration.</li>
                <li>Requires compatibility approval before shipping/drop-off; once paid at Checkout, builds are tracked in Orders.</li>
                <li>Individual customer-provided parts remain covered under their respective manufacturer warranties.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Sparkles size={16} />
                <span>Includes 1 Free Service Session</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4">
                <li>BYOP builds qualify for <strong>only one (1) complimentary service session</strong> within the 1-year coverage window.</li>
                <li>Includes deep anti-static dust purge, fan cleaning, and premium thermal paste reapplication.</li>
                <li>Labor and cleaning consumables are 100% free; courier shipping logistics are borne by the customer.</li>
                <li>Unclaimed service expires automatically upon conclusion of the 1-year warranty period.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 4: Strict No Return Policy */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600/20 text-xs font-bold text-red-500">
              04
            </span>
            <h2 className="text-xl font-bold text-white">Strict No-Return & No-Refund Policy</h2>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Because Zen PCs manufactures custom-tailored personal computers involving bespoke component
            allocation, unsealed OEM hardware, dynamic testing labor, and serialized component registration:
          </p>

          <div className="rounded-xl border border-red-900/60 bg-red-950/20 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-red-400">
              <Ban size={18} />
              <span>All Sales Are Final</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              We do not accept returns, buyer-remorse refunds, or order cancellations once assembly or part
              allocation has commenced. Customers must verify their configuration specifications prior to
              confirming their order.
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed">
              If any component arrives dead on arrival (DOA) or damaged in transit, it will be repaired or
              replaced immediately under our warranty RMA program at zero component cost to the client.
            </p>
            <p className="text-xs text-amber-300/90 leading-relaxed">
              <strong>Razorpay Gateway Fee Policy:</strong> In the rare event an exception refund or cancellation is approved on a Razorpay order, non-refundable Razorpay processing fees (~2.36% incl. 18% GST) are never refunded and are deducted from the refunded amount. For ₹2,00,000+ builds, we recommend 0%-fee NEFT / RTGS / IMPS bank transfers or UPI.
            </p>
            <div className="rounded-lg border border-zinc-800/80 bg-black/50 p-3.5 text-xs text-zinc-300 space-y-1">
              <span className="font-bold text-white">Standalone Components Store Policy:</span>
              <p className="text-zinc-400">
                For individual hardware parts bought via our Components store, <strong>warranty is up to the brand itself (not Zen PCs)</strong> and all sales are strictly final with <strong>no refunds</strong>. Warranty claims and technical replacements are handled directly by the respective brand manufacturer through their authorized service centers using your provided GST tax invoice.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Return Merchandise Authorization (RMA) Workflow */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500/20 text-xs font-bold text-blue-500">
              05
            </span>
            <h2 className="text-xl font-bold text-white">RMA Claim Procedure (Step-by-Step)</h2>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            In the rare event of a component failure, follow this 4-step RMA claim protocol:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-bold text-red-500">Step 1</span>
              <h4 className="text-xs font-semibold text-white">File RMA Ticket</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Visit the Support portal or email support with your Order ID, component serial, and error video.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-bold text-red-500">Step 2</span>
              <h4 className="text-xs font-semibold text-white">Remote Diagnostic</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                A Zen engineer connects via video or remote session to isolate software from hardware faults.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-bold text-red-500">Step 3</span>
              <h4 className="text-xs font-semibold text-white">Secure Packaging</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Ship the isolated component (or chassis) using the original protective dual-box packaging.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-bold text-red-500">Step 4</span>
              <h4 className="text-xs font-semibold text-white">Expedited Swap</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                The replacement part is benchmarked, installed, and shipped back with priority insurance.
              </p>
            </div>
          </div>
        </div>

        {/* Need Help CTA Box */}
        <div className="rounded-2xl border border-zinc-800 bg-gradient-to-r from-zinc-900 to-black p-8 text-center space-y-4">
          <h3 className="text-lg font-bold text-white">Have a Warranty or Service Question?</h3>
          <p className="text-xs text-zinc-400 max-w-xl mx-auto">
            Our technical support specialists are available Monday through Saturday (10:00 AM – 8:00 PM IST)
            to answer diagnostic questions and guide your RMA tickets.
          </p>
          <div className="pt-2 flex justify-center gap-4 text-xs">
            <Link
              href="/support"
              className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700 transition"
            >
              Contact Support Desk
            </Link>
            <Link
              href="/orders"
              className="rounded-lg border border-zinc-700 bg-zinc-800/60 px-5 py-2.5 font-semibold text-zinc-200 hover:text-white transition"
            >
              View My Order Warranty
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
