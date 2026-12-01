// components/layout/Footer.tsx
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Truck, CreditCard, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-black text-zinc-400">
      {/* Top Value Strip */}
      <div className="border-b border-zinc-900 py-4 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4 text-[11px] sm:text-xs">
            <Link href="/warranty-rma" className="flex items-center gap-2.5 transition hover:opacity-80">
              <ShieldCheck className="h-4 w-4 text-red-500 shrink-0" />
              <span className="font-medium text-zinc-300">3-Yr Warranty (3 Free Services)</span>
            </Link>
            <div className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 text-red-500 shrink-0" />
              <span className="font-medium text-zinc-300">White-Glove Pan-India Delivery</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CreditCard className="h-4 w-4 text-red-500 shrink-0" />
              <span className="font-medium text-zinc-300">Credit / Debit Card & NetBanking</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-red-500 shrink-0" />
              <span className="font-medium text-zinc-300">256-Bit Encrypted Checkout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-5 sm:gap-8 md:grid-cols-4">
          {/* Brand Info */}
          <div className="col-span-2 space-y-2.5 sm:space-y-4 md:col-span-1">
            <Link href="/" className="inline-block">
              <div className="relative h-12 w-48 transition-transform duration-300 hover:scale-105">
                <Image
                  src="/images/logo/zen-logo-horizontal-v2.png"
                  alt="Zen PCs Logo"
                  fill
                  sizes="200px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Custom high-performance personal computers, built and benchmarked for gaming,
              streaming, and professional workloads.
            </p>
          </div>

          {/* Platforms */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Platforms
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/ready-pcs" className="hover:text-white transition">
                  Ready-To-Ship PCs
                </Link>
              </li>
              <li>
                <Link href="/pc-builder" className="hover:text-white transition">
                  Custom PC Builder
                </Link>
              </li>
              <li>
                <Link href="/components" className="hover:text-white transition">
                  Components & Upgrades
                </Link>
              </li>
              <li>
                <Link href="/bring-your-parts" className="hover:text-white transition">
                  Bring Your Own Parts (BYOP)
                </Link>
              </li>
              <li>
                <Link href="/fps-calculator" className="hover:text-white transition">
                  FPS Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/account" className="hover:text-white transition">
                  Account Dashboard
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white transition">
                  Track Orders
                </Link>
              </li>
              <li>
                <Link href="/warranty-rma" className="hover:text-white transition">
                  Warranty & RMA Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition">
                  Help & FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Payment & Security
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed mb-3">
              Online UPI, Cards (Visa, MasterCard, RuPay), and Cash on Delivery / Pay on Setup across India.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-zinc-300">Visa</span>
              <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-zinc-300">MasterCard</span>
              <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-zinc-300">RuPay</span>
              <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-zinc-300">UPI / QR</span>
              <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-zinc-300">Cash on Delivery</span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
          <p>© {new Date().getFullYear()} Zen PCs. All rights reserved. • BCA Minor Project</p>
          <div className="flex items-center gap-5 text-[11px] text-zinc-400">
            <Link href="/terms" className="hover:text-white transition">Terms & Conditions</Link>
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/warranty-rma" className="hover:text-white transition">Warranty & RMA</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
