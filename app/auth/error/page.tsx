// app/auth/error/page.tsx
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function AuthErrorPage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      <section className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/30 bg-red-950/30 text-red-400">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-black text-white">Authentication Failed</h1>
          <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
            We couldn&apos;t complete your sign-in request. Please try signing in again from your account page.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              href="/account"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700"
            >
              Try Again
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back Home
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
