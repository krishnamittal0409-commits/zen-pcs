// components/invoice/InvoiceView.tsx
"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  Printer,
  ExternalLink,
  X,
  CheckCircle2,
  FileText,
} from "lucide-react";
import {
  generateInvoiceNumber,
  resolveHSNCode,
  parsePaymentMetadata,
  numberToIndianWords,
} from "@/lib/invoice";

export interface InvoiceOrderItem {
  id?: number;
  name: string;
  price: number;
  quantity: number;
}

export interface InvoiceOrder {
  id: number;
  total: number;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  customer_address?: string;
  created_at: string;
  items?: InvoiceOrderItem[];
}

interface InvoiceViewProps {
  order: InvoiceOrder;
  items: InvoiceOrderItem[];
  onClose?: () => void;
  isModal?: boolean;
}

function formatINR(val: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(val);
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function InvoiceView({
  order,
  items,
  onClose,
  isModal = false,
}: InvoiceViewProps) {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const invoiceNo = generateInvoiceNumber(order.id, order.created_at);
  const invoiceDate = formatDate(order.created_at);
  const paymentMeta = parsePaymentMetadata(order.customer_address || "");

  const isOnline =
    order.status.toLowerCase().includes("paid") ||
    order.status.toLowerCase().includes("razorpay") ||
    paymentMeta.paymentMode.toLowerCase().includes("online");

  // Calculate taxes: Standard Indian GST 18% inclusive
  // Taxable Value = Total / 1.18
  // Total GST = Total - Taxable Value
  // CGST = Total GST / 2 (9%)
  // SGST = Total GST / 2 (9%)
  const grandTotal = Number(order.total) || 0;
  const taxableSubtotal = grandTotal / 1.18;
  const totalGst = grandTotal - taxableSubtotal;
  const cgst = totalGst / 2;
  const sgst = totalGst / 2;

  // Determine build classification
  const isBYOP = items.some(
    (i) =>
      i.name.toLowerCase().includes("byop") ||
      i.name.toLowerCase().includes("bring your own parts") ||
      i.name.toLowerCase().includes("assembly fee") ||
      i.name.toLowerCase().includes("parts assembly")
  );

  const hasPreBuildOrFullBuild =
    !isBYOP &&
    (items.some(
      (i) =>
        i.name.toLowerCase().includes("zen") ||
        i.name.toLowerCase().includes("starter") ||
        i.name.toLowerCase().includes("pro") ||
        i.name.toLowerCase().includes("horizon") ||
        i.name.toLowerCase().includes("ultra") ||
        i.name.toLowerCase().includes("apex") ||
        i.name.toLowerCase().includes("build") ||
        i.name.toLowerCase().includes("ready pc") ||
        i.name.toLowerCase().includes("custom pc") ||
        i.name.toLowerCase().includes("gaming pc")
    ) || items.length >= 3);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={isModal ? "relative w-full max-w-4xl mx-auto my-6" : "w-full max-w-4xl mx-auto py-8"}>
      {/* Top Action Bar (Hidden on print) */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600/10 text-red-500 border border-red-500/20">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">Tax Invoice</span>
              <span className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] font-mono text-zinc-300">
                {invoiceNo}
              </span>
              <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-400">
                Demo Project
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              A4 Vector Print • Academic / Portfolio Project Showcase
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-red-950/50 transition hover:bg-red-500 active:scale-95"
            title="Download or Print PDF"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>

          {isModal && (
            <Link
              href={`/orders/invoice?orderId=${order.id}`}
              target="_blank"
              className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700 hover:text-white"
              title="Open full page invoice in new tab"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">New Tab</span>
            </Link>
          )}

          {onClose && (
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-800/80 text-zinc-400 transition hover:bg-zinc-700 hover:text-white"
              title="Close viewer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Actual A4 Printable Invoice Document */}
      <div
        ref={invoiceRef}
        id="printable-invoice"
        className="invoice-paper mx-auto overflow-hidden rounded-2xl border border-zinc-300 bg-white p-8 sm:p-12 text-zinc-900 shadow-2xl print:border-none print:shadow-none print:p-0 print:rounded-none"
        style={{ minHeight: "1123px" }}
      >
        {/* Demo Notice Banner */}
        <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-center text-xs text-amber-800 font-medium">
          <strong>DEMO PROJECT SHOWCASE:</strong> This invoice is generated for demonstration purposes within the Zen PCs web project. Not for legal commercial or tax filing.
        </div>

        {/* Header Section */}
        <div className="border-b-2 border-zinc-900 pb-6">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950">
                  ZEN<span className="text-red-600">PCS</span>
                </span>
                <span className="rounded border border-zinc-300 bg-zinc-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-700">
                  Demo Project Lab
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-zinc-600">
                High-Performance Custom Gaming Rigs & Hardware Platform
              </p>
              <div className="mt-2 text-xs text-zinc-600 leading-relaxed">
                <p className="font-semibold text-zinc-900">Zen PCs Lab (Academic / Portfolio Project)</p>
                <p>ABCD Building, ABCD Street, Phase ABCD</p>
                <p>ABCD City, State ABCD - 000000 (DEMO ADDRESS)</p>
                <p>
                  <span className="font-semibold text-zinc-800">GSTIN:</span> UNREGISTERED (Demo Project) |{" "}
                  <span className="font-semibold text-zinc-800">State:</span> ABCD (00)
                </p>
                <p>
                  <span className="font-semibold text-zinc-800">Contact:</span> demo@example.com | +91 00000 00000 (Demo Only)
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <div className="inline-block rounded-lg bg-zinc-900 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white print:bg-zinc-900 print:text-white">
                TAX INVOICE (DEMO)
              </div>
              <p className="mt-1 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                Customer Copy (Demonstration)
              </p>

              <div className="mt-4 space-y-1 text-xs">
                <p>
                  <span className="text-zinc-500 font-medium">Invoice No: </span>
                  <span className="font-mono font-bold text-zinc-950">{invoiceNo}</span>
                </p>
                <p>
                  <span className="text-zinc-500 font-medium">Invoice Date: </span>
                  <span className="font-semibold text-zinc-900">{invoiceDate}</span>
                </p>
                <p>
                  <span className="text-zinc-500 font-medium">Order Reference: </span>
                  <span className="font-mono font-bold text-zinc-900">#{order.id}</span>
                </p>
                <p>
                  <span className="text-zinc-500 font-medium">Place of Supply: </span>
                  <span className="font-semibold text-zinc-900">State ABCD (Code 00) / Inter-State</span>
                </p>
                <p>
                  <span className="text-zinc-500 font-medium">Reverse Charge: </span>
                  <span className="font-semibold text-zinc-900">No</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bill To & Payment Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-zinc-200 py-6 text-xs">
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
              Billed To / Shipped To:
            </h4>
            <div className="space-y-1 text-zinc-800">
              <p className="text-sm font-bold text-zinc-950">
                {order.customer_name || "Valued Client"}
              </p>
              <p className="text-zinc-700">
                <span className="font-medium text-zinc-500">Contact: </span>
                {order.customer_phone || "N/A"}
              </p>
              <p className="text-zinc-700 leading-relaxed whitespace-pre-line">
                <span className="font-medium text-zinc-500">Address: </span>
                {paymentMeta.cleanAddress}
              </p>
            </div>
          </div>

          <div className="sm:border-l sm:border-zinc-200 sm:pl-6">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
              Payment & Fulfillment Terms:
            </h4>
            <div className="space-y-1.5 text-zinc-800">
              <p>
                <span className="font-medium text-zinc-500">Payment Status: </span>
                <span
                  className={`inline-block font-bold ${
                    isOnline ? "text-emerald-700" : "text-amber-700"
                  }`}
                >
                  {isOnline ? "Prepaid (Confirmed Online)" : "Pay on Delivery / Installation"}
                </span>
              </p>
              <p>
                <span className="font-medium text-zinc-500">Payment Mode: </span>
                <span className="font-medium text-zinc-900">{paymentMeta.paymentMode}</span>
              </p>
              {paymentMeta.paymentId && (
                <p>
                  <span className="font-medium text-zinc-500">Gateway Txn ID: </span>
                  <span className="font-mono text-xs font-semibold text-zinc-900">
                    {paymentMeta.paymentId}
                  </span>
                </p>
              )}
              <p>
                <span className="font-medium text-zinc-500">Fulfillment: </span>
                <span className="font-semibold text-zinc-900">
                  White-Glove Pan-India Transit / Dedicated Lab Bay Dispatch
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="py-6">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b-2 border-zinc-900 bg-zinc-100 text-[11px] font-bold uppercase tracking-wider text-zinc-700 print:bg-zinc-100">
                <th className="py-2.5 px-3 w-8">#</th>
                <th className="py-2.5 px-3">Item Description</th>
                <th className="py-2.5 px-3 text-center">HSN/SAC</th>
                <th className="py-2.5 px-3 text-center w-12">Qty</th>
                <th className="py-2.5 px-3 text-right">Taxable Rate</th>
                <th className="py-2.5 px-3 text-right">Taxable Amt</th>
                <th className="py-2.5 px-3 text-right">GST (18%)</th>
                <th className="py-2.5 px-3 text-right">Total (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {items.map((item, index) => {
                const itemTotal = item.price * item.quantity;
                const itemTaxable = itemTotal / 1.18;
                const itemGst = itemTotal - itemTaxable;
                const unitTaxable = itemTaxable / item.quantity;
                const hsn = resolveHSNCode(item.name);

                return (
                  <tr key={item.id || index} className="text-zinc-800">
                    <td className="py-3 px-3 font-semibold text-zinc-500">{index + 1}</td>
                    <td className="py-3 px-3">
                      <p className="font-bold text-zinc-950">{item.name}</p>
                      <p className="text-[10px] text-zinc-500">{hsn.desc}</p>
                    </td>
                    <td className="py-3 px-3 text-center font-mono text-[11px] text-zinc-600">
                      {hsn.code}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-zinc-900">
                      {item.quantity}
                    </td>
                    <td className="py-3 px-3 text-right font-mono">
                      {formatINR(unitTaxable)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono">
                      {formatINR(itemTaxable)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-zinc-600">
                      {formatINR(itemGst)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-zinc-950">
                      {formatINR(itemTotal)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Calculation & Amount in Words Section */}
        <div className="border-t-2 border-zinc-900 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            {/* Left: Amount in Words & Tax Breakdown */}
            <div className="space-y-4">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Total Amount in Words:
                </span>
                <p className="mt-1 text-xs font-bold text-zinc-950 leading-relaxed">
                  {numberToIndianWords(grandTotal)}
                </p>
              </div>

              {/* Tax Breakup Box */}
              <div className="rounded-xl border border-zinc-200 p-3.5 text-[11px]">
                <span className="block font-bold text-zinc-800 mb-2 uppercase tracking-wider text-[10px]">
                  Tax Assessment Schedule (18% GST Applicable Rate):
                </span>
                <div className="space-y-1 text-zinc-600">
                  <div className="flex justify-between">
                    <span>Central Tax (CGST @ 9%):</span>
                    <span className="font-mono font-semibold text-zinc-800">{formatINR(cgst)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>State Tax (SGST @ 9%):</span>
                    <span className="font-mono font-semibold text-zinc-800">{formatINR(sgst)}</span>
                  </div>
                  <div className="flex justify-between border-t border-zinc-200 pt-1 font-bold text-zinc-900">
                    <span>Total Tax Assessed (18%):</span>
                    <span className="font-mono">{formatINR(totalGst)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Subtotals and Grand Total */}
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 space-y-2 text-xs">
              {(() => {
                const itemsSum = items.reduce((s, i) => s + i.price * i.quantity, 0);
                const discountAmt = itemsSum - grandTotal;
                if (discountAmt > 1) {
                  return (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Promo / Special Discount:</span>
                      <span className="font-mono">-{formatINR(discountAmt)}</span>
                    </div>
                  );
                }
                return null;
              })()}
              <div className="flex justify-between text-zinc-600">
                <span>Taxable Amount (Excl. Taxes):</span>
                <span className="font-mono font-semibold text-zinc-900">
                  {formatINR(taxableSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>CGST (9.00%):</span>
                <span className="font-mono font-semibold text-zinc-900">{formatINR(cgst)}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>SGST (9.00%):</span>
                <span className="font-mono font-semibold text-zinc-900">{formatINR(sgst)}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>White-Glove Insured Shipping:</span>
                <span className="font-mono font-bold text-emerald-700">FREE / COMPLIMENTARY</span>
              </div>

              <div className="border-t-2 border-zinc-900 pt-3 flex justify-between items-baseline">
                <span className="text-sm font-extrabold text-zinc-950 uppercase">
                  Grand Total (INR):
                </span>
                <span className="text-xl font-black text-red-600 font-mono">
                  {formatINR(grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Official Terms & Warranty Mandates */}
        <div className="mt-8 border-t border-zinc-300 pt-6 text-[10px] text-zinc-600 space-y-3">
          <h5 className="font-bold uppercase tracking-wider text-zinc-900 text-[11px]">
            Terms of Sale, Warranty Mandates & Conditions:
          </h5>
          <ol className="list-decimal pl-4 space-y-2 leading-relaxed">
            {hasPreBuildOrFullBuild ? (
              <li>
                <strong className="text-zinc-900">Zen PCs 3-Year Comprehensive Hardware Warranty:</strong> Pre-built
                gaming PCs and custom system builds purchased from Zen PCs carry our comprehensive{" "}
                <strong className="text-zinc-900">3-Year Hardware Warranty</strong> directly provided by Zen PCs.
                This covers 100% free diagnostics, technical labor, and hardware repair/replacement handled directly
                by Zen PCs. The customer does not need to handle warranty claims with individual component brands.
                Additionally, this system includes{" "}
                <strong className="text-zinc-900">3 Complimentary Annual Maintenance & Thermal Repasting Services</strong>{" "}
                (shipping covered by the customer).
              </li>
            ) : isBYOP ? (
              <li>
                <strong className="text-zinc-900">Zen PCs 1-Year Assembly Warranty:</strong> Bring-Your-Own-Parts (BYOP)
                assemblies include our 1-Year Comprehensive Assembly Warranty covering cleanroom assembly craftsmanship
                and 1 complimentary maintenance service. Because individual hardware components were provided by the
                customer, individual component warranties remain directly with their respective brands.
              </li>
            ) : (
              <li>
                <strong className="text-zinc-900">Component Manufacturer Warranty:</strong> Individual standalone
                components purchased separately (without a full system build) carry their official manufacturer
                warranties serviced directly by the respective brands (e.g. ASUS, MSI, Gigabyte, Corsair, Zotac, AMD,
                Intel, Kingston, WD) through their authorized national service centers.
              </li>
            )}

            <li>
              <strong className="text-zinc-900">Strict Return & Refund Policy:</strong> As per company policy,
              all sales of custom-built systems, pre-configured gaming rigs, precision assemblies, and components are
              strictly final. We operate on a strict <strong>NO REFUNDS / NO RETURNS</strong> policy once an order
              has been placed, dispatched, or assembled.
            </li>

            <li>
              <strong className="text-zinc-900">Damaged in Transit / DOA:</strong> Any transit physical damage
              or Dead-On-Arrival component must be reported with unboxing video footage within 24 hours of delivery
              for prompt replacement.
            </li>

            <li>
              <strong className="text-zinc-900">Showcase Project Disclaimer:</strong> This document is a
              demonstration invoice generated for academic and portfolio showcase purposes within the Zen PCs web
              project. All addresses, tax identifiers, and contact details are demo placeholders (ABCD).
            </li>
          </ol>
        </div>

        {/* Declaration & Authorized Signatory */}
        <div className="mt-8 border-t border-zinc-200 pt-6">
          <div className="flex flex-col sm:flex-row items-end justify-between gap-6">
            <div className="text-[10px] text-zinc-500 max-w-sm">
              <p className="font-semibold text-zinc-800 uppercase tracking-wider">Project Notice & Declaration:</p>
              <p className="mt-1 leading-relaxed">
                This is a demonstration invoice generated for academic showcase and portfolio demonstration
                purposes for the Zen PCs web application. No commercial legal tax liability is implied.
              </p>
            </div>

            <div className="text-right">
              <div className="inline-block border border-dashed border-zinc-300 rounded-lg p-3 bg-zinc-50/50 text-center min-w-[200px]">
                <div className="text-[11px] font-bold text-zinc-900">For ZEN PCS (Demo Project)</div>
                <div className="my-2 flex justify-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Demo Authenticated</span>
                  </div>
                </div>
                <p className="text-[10px] text-zinc-500">Authorized Signatory (Demo)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
