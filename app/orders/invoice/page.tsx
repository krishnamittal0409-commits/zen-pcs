// app/orders/invoice/page.tsx
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InvoiceView, { InvoiceOrder, InvoiceOrderItem } from "@/components/invoice/InvoiceView";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";

const supabase = createClient();

function InvoiceContent() {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const searchParams = useSearchParams();
  const orderIdParam = searchParams.get("orderId") || searchParams.get("order") || searchParams.get("id");
  const autoPrint = searchParams.get("print") === "true" || searchParams.get("print") === "1";

  const [order, setOrder] = useState<InvoiceOrder | null>(null);
  const [items, setItems] = useState<InvoiceOrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;

    if (!orderIdParam) {
      Promise.resolve().then(() => {
        setError("No Order ID specified. Please select an order from your order list.");
        setLoading(false);
      });
      return;
    }

    if (!user) {
      Promise.resolve().then(() => {
        setError("Please sign in to view this tax invoice.");
        setLoading(false);
      });
      return;
    }

    async function loadOrder() {
      try {
        setLoading(true);
        setError(null);

        // Fetch Order (scoped to user unless admin)
        let query = supabase.from("orders").select("*").eq("id", orderIdParam);
        if (!isAdmin) {
          query = query.eq("user_id", user!.id);
        }

        const { data: orderData, error: orderErr } = await query.maybeSingle();

        if (orderErr || !orderData) {
          setError(`Order #${orderIdParam} could not be found or you do not have permission to view it.`);
          setLoading(false);
          return;
        }

        // Fetch Order Items
        const { data: itemsData, error: itemsErr } = await supabase
          .from("order_items")
          .select("id, name, price, quantity")
          .eq("order_id", orderIdParam);

        if (itemsErr) {
          console.error("Error fetching order items:", itemsErr);
        }

        setOrder(orderData as InvoiceOrder);
        setItems((itemsData ?? []) as InvoiceOrderItem[]);
        setLoading(false);

        // If autoPrint requested, trigger after brief render settle
        if (autoPrint) {
          setTimeout(() => {
            window.print();
          }, 600);
        }
      } catch (err: unknown) {
        console.error("Failed to load invoice:", err);
        setError("Failed to generate invoice. Please try again or contact Zen PCs support.");
        setLoading(false);
      }
    }

    loadOrder();
  }, [user, authLoading, isAdmin, orderIdParam, autoPrint]);

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-zinc-400">
        <Loader2 className="h-8 w-8 animate-spin text-red-500" />
        <p className="text-sm">Preparing Tax Invoice…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-950/30 text-red-400">
          <AlertCircle className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold text-white">Invoice Unavailable</h1>
        <p className="mt-2 text-sm text-zinc-400">{error || "Order not found."}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-500"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Orders</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-8">
      <div className="no-print mx-auto max-w-4xl mb-4">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Order History</span>
        </Link>
      </div>

      <InvoiceView order={order} items={items} />
    </div>
  );
}

export default function OrderInvoicePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="no-print">
        <Navbar />
      </div>
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-zinc-400">
            <Loader2 className="h-8 w-8 animate-spin text-red-500" />
            <p className="text-sm">Loading Invoice…</p>
          </div>
        }
      >
        <InvoiceContent />
      </Suspense>
      <div className="no-print">
        <Footer />
      </div>
    </main>
  );
}
