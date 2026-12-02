// lib/pnl-pdf.ts

export type PnlPdfReportType = "all" | "profits" | "expenses" | "revenue" | "refunds";

export interface PdfOrderInput {
  id: number;
  total: number;
  status: string;
  customer_name: string | null;
  created_at: string;
  cost_price?: number | null;
  refund_amount?: number | null;
  refund_reason?: string | null;
}

export interface PdfExpenseInput {
  id: number;
  title: string;
  category: string;
  amount: number;
  expense_date: string;
  notes: string | null;
}

export interface PdfSummaryInput {
  grossRevenue: number;
  totalRefunds: number;
  totalGatewayFees: number;
  netSales: number;
  totalCogs: number;
  grossProfit: number;
  salaryExpenses: number;
  rentExpenses: number;
  otherExpenses: number;
  totalOpEx: number;
  netProfit: number;
  marginPct: number;
}

export interface GeneratePnlPdfOptions {
  reportType: PnlPdfReportType;
  periodLabel: string;
  fileSlug: string;
  gatewayFeePct: number;
  summary: PdfSummaryInput;
  expenses: PdfExpenseInput[];
  orders: PdfOrderInput[];
}

const GW_FEE_TAG_REGEX = /\s*\[GW_FEE:(\d+)\]/i;

/** Extract custom non-refundable gateway fee stored in refund_reason, or null if using rate default. */
export function extractGatewayFee(reason?: string | null): number | null {
  if (!reason) return null;
  const match = reason.match(GW_FEE_TAG_REGEX);
  return match ? Number(match[1]) : null;
}

/** Remove internal [GW_FEE:...] tag from refund_reason for clean display. */
export function stripGatewayFeeTag(reason?: string | null): string {
  if (!reason) return "";
  return reason.replace(GW_FEE_TAG_REGEX, "").trim();
}

/** Persist optional custom gateway fee metadata inside refund_reason without extra DB columns. */
export function injectGatewayFeeTag(reason: string, feeAmount: number | null): string {
  const clean = stripGatewayFeeTag(reason);
  if (feeAmount === null || feeAmount < 0 || Number.isNaN(feeAmount)) return clean;
  const tag = `[GW_FEE:${Math.round(feeAmount)}]`;
  return clean ? `${clean} ${tag}` : tag;
}

/** Compute refund, COGS, non-refundable Razorpay fee loss, and net profit for one order. */
export function resolveOrderFinancials(o: PdfOrderInput, gatewayFeePct: number) {
  const total = Number(o.total || 0);
  const statusLower = (o.status || "").toLowerCase();
  const isRefundStatus = statusLower.includes("cancel") || statusLower.includes("refund");
  const explicitRefund = Number(o.refund_amount || 0);
  const refundAmt = explicitRefund > 0 ? explicitRefund : isRefundStatus ? total : 0;
  const isFullyRefunded = total > 0 && refundAmt >= total;

  const hasExactCost = o.cost_price !== undefined && o.cost_price !== null;
  const costVal = hasExactCost
    ? Number(o.cost_price)
    : isRefundStatus || isFullyRefunded
    ? 0
    : Math.round(total * 0.85);

  const taggedFee = extractGatewayFee(o.refund_reason);
  const gatewayFeeLoss =
    refundAmt > 0
      ? taggedFee !== null
        ? taggedFee
        : Math.round(refundAmt * (Math.max(0, gatewayFeePct) / 100))
      : 0;

  const profit = total - refundAmt - costVal - gatewayFeeLoss;
  return {
    refundAmt,
    costVal,
    gatewayFeeLoss,
    profit,
    isEstimatedCost: !hasExactCost && !isRefundStatus && !isFullyRefunded,
    hasCustomGatewayFee: taggedFee !== null,
  };
}

const REPORT_META: Record<PnlPdfReportType, { subtitle: string; filePrefix: string }> = {
  all: {
    subtitle: "COMPLETE PROFIT & LOSS STATEMENT (ALL-IN-ONE)",
    filePrefix: "Full-PnL",
  },
  profits: {
    subtitle: "PROFITS STATEMENT (GROSS & NET PROFIT BREAKDOWN)",
    filePrefix: "Profits",
  },
  expenses: {
    subtitle: "OPERATING EXPENSES REPORT (SALARIES, RENT & OVERHEADS)",
    filePrefix: "Expenses",
  },
  revenue: {
    subtitle: "GROSS REVENUE & SALES STATEMENT",
    filePrefix: "Gross-Revenue",
  },
  refunds: {
    subtitle: "REFUNDS, CANCELLATIONS & GATEWAY FEE LOSS REPORT",
    filePrefix: "Refunds",
  },
};

function fmtInrPdf(val: number): string {
  const abs = Math.round(Math.abs(val));
  const formatted = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(abs);
  return `${val < 0 ? "-" : ""}INR ${formatted}`;
}

function clipText(val: string, maxLen: number): string {
  const clean = val.replace(/[^\x20-\x7E]/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 3)}...`;
}

/** Generate and download an accountant-ready A4 PDF statement for the requested report type. */
export async function downloadPnlPdf({
  reportType,
  periodLabel,
  fileSlug,
  gatewayFeePct,
  summary,
  expenses,
  orders,
}: GeneratePnlPdfOptions): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const meta = REPORT_META[reportType];

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  type SummaryRow = {
    label: string;
    amount: string;
    bold?: boolean;
    fill?: [number, number, number];
    color?: [number, number, number];
  };

  const renderSummaryBlock = (title: string, rows: SummaryRow[]) => {
    ensureSpace(16);
    doc.setTextColor(20, 20, 24);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text(title, margin, y);
    y += 5;

    for (const row of rows) {
      ensureSpace(8);
      if (row.fill) {
        doc.setFillColor(row.fill[0], row.fill[1], row.fill[2]);
        doc.rect(margin, y, contentWidth, 7.2, "F");
      }
      doc.setDrawColor(225, 225, 230);
      doc.line(margin, y + 7.2, margin + contentWidth, y + 7.2);

      doc.setFont("helvetica", row.bold ? "bold" : "normal");
      doc.setFontSize(9.3);
      const col = row.color ?? [30, 30, 36];
      doc.setTextColor(col[0], col[1], col[2]);
      doc.text(row.label, margin + 2.5, y + 5);
      doc.text(row.amount, pageWidth - margin - 2.5, y + 5, { align: "right" });
      y += 7.2;
    }

    y += 8;
  };

  // Header Band
  doc.setFillColor(18, 18, 22);
  doc.rect(0, 0, pageWidth, 34, "F");
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 34, pageWidth, 1.2, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.text("ZEN PCS", margin, 14);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(210, 210, 220);
  doc.text(meta.subtitle, margin, 21);
  doc.text(`Statement Period: ${clipText(periodLabel, 40)}`, margin, 27.5);

  const generatedAt = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  doc.text(`Generated: ${generatedAt}`, pageWidth - margin, 21, { align: "right" });
  doc.text(
    `Orders: ${orders.length}  |  Gateway Fee: ${gatewayFeePct}%`,
    pageWidth - margin,
    27.5,
    { align: "right" }
  );

  y = 44;

  const grossMarginPct =
    summary.netSales > 0 ? Math.round((summary.grossProfit / summary.netSales) * 1000) / 10 : 0;

  if (reportType === "all") {
    renderSummaryBlock("1. Complete Profit & Loss Summary", [
      { label: `Gross Revenue (${orders.length} orders)`, amount: fmtInrPdf(summary.grossRevenue) },
      { label: "Less: Customer Refunds & Cancellations", amount: fmtInrPdf(-summary.totalRefunds), color: [185, 28, 28] },
      { label: "Net Sales Revenue", amount: fmtInrPdf(summary.netSales), bold: true, fill: [244, 244, 246] },
      { label: "Less: Hardware / Cost of Goods Sold (COGS)", amount: fmtInrPdf(-summary.totalCogs) },
      {
        label: `${summary.grossProfit >= 0 ? "Gross Profit" : "Gross Loss"} (Gross Margin: ${grossMarginPct}%)`,
        amount: fmtInrPdf(summary.grossProfit),
        bold: true,
        fill: summary.grossProfit >= 0 ? [236, 253, 245] : [254, 242, 242],
        color: summary.grossProfit >= 0 ? [4, 120, 87] : [185, 28, 28],
      },
      {
        label: `Less: Non-Refundable Gateway Fees Lost (Razorpay ${gatewayFeePct}%)`,
        amount: fmtInrPdf(-summary.totalGatewayFees),
        color: [185, 28, 28],
      },
      { label: "Less: Employee Salaries", amount: fmtInrPdf(-summary.salaryExpenses) },
      { label: "Less: Workshop / Office Rent", amount: fmtInrPdf(-summary.rentExpenses) },
      { label: "Less: Utilities, Marketing, Logistics & Overheads", amount: fmtInrPdf(-summary.otherExpenses) },
      {
        label: "Total Operating Expenses (OpEx)",
        amount: fmtInrPdf(-summary.totalOpEx),
        bold: true,
        fill: [255, 247, 237],
        color: [194, 65, 12],
      },
      {
        label: `${summary.netProfit >= 0 ? "NET PROFIT" : "NET LOSS"} (Net Margin: ${summary.marginPct}%)`,
        amount: fmtInrPdf(summary.netProfit),
        bold: true,
        fill: summary.netProfit >= 0 ? [209, 250, 229] : [254, 226, 226],
        color: summary.netProfit >= 0 ? [6, 95, 70] : [153, 27, 27],
      },
    ]);
  } else if (reportType === "profits") {
    renderSummaryBlock("1. Profit Summary (Gross & Net Profit)", [
      { label: `Gross Revenue (${orders.length} orders)`, amount: fmtInrPdf(summary.grossRevenue) },
      { label: "Less: Refunds Deducted", amount: fmtInrPdf(-summary.totalRefunds), color: [185, 28, 28] },
      { label: "Less: Hardware / COGS", amount: fmtInrPdf(-summary.totalCogs) },
      {
        label: `${summary.grossProfit >= 0 ? "Gross Profit" : "Gross Loss"} (Gross Margin: ${grossMarginPct}%)`,
        amount: fmtInrPdf(summary.grossProfit),
        bold: true,
        fill: [236, 253, 245],
        color: summary.grossProfit >= 0 ? [4, 120, 87] : [185, 28, 28],
      },
      {
        label: `Less: Non-Refundable Gateway Fees Lost (${gatewayFeePct}%)`,
        amount: fmtInrPdf(-summary.totalGatewayFees),
        color: [185, 28, 28],
      },
      { label: "Less: Total Operating Expenses (Salaries, Rent & Overheads)", amount: fmtInrPdf(-summary.totalOpEx) },
      {
        label: `${summary.netProfit >= 0 ? "NET PROFIT" : "NET LOSS"} (Net Margin: ${summary.marginPct}%)`,
        amount: fmtInrPdf(summary.netProfit),
        bold: true,
        fill: summary.netProfit >= 0 ? [209, 250, 229] : [254, 226, 226],
        color: summary.netProfit >= 0 ? [6, 95, 70] : [153, 27, 27],
      },
    ]);
  } else if (reportType === "expenses") {
    const utilities = expenses.filter((e) => e.category === "utilities").reduce((s, e) => s + Number(e.amount || 0), 0);
    const marketing = expenses.filter((e) => e.category === "marketing").reduce((s, e) => s + Number(e.amount || 0), 0);
    const logistics = expenses.filter((e) => e.category === "logistics").reduce((s, e) => s + Number(e.amount || 0), 0);
    const other = expenses.filter((e) => e.category === "other").reduce((s, e) => s + Number(e.amount || 0), 0);

    renderSummaryBlock("1. Operating Expenses Summary by Category", [
      { label: "Employee Salaries", amount: fmtInrPdf(summary.salaryExpenses) },
      { label: "Workshop / Office Rent", amount: fmtInrPdf(summary.rentExpenses) },
      { label: "Utilities & Internet", amount: fmtInrPdf(utilities) },
      { label: "Marketing & Ads", amount: fmtInrPdf(marketing) },
      { label: "Packaging & Logistics", amount: fmtInrPdf(logistics) },
      { label: "Other Overheads", amount: fmtInrPdf(other) },
      {
        label: `TOTAL OPERATING EXPENSES (${expenses.length} entries)`,
        amount: fmtInrPdf(summary.totalOpEx),
        bold: true,
        fill: [255, 247, 237],
        color: [194, 65, 12],
      },
    ]);
  } else if (reportType === "revenue") {
    const avgOrder = orders.length > 0 ? Math.round(summary.grossRevenue / orders.length) : 0;
    renderSummaryBlock("1. Gross Revenue & Net Sales Summary", [
      { label: "Total Orders Processed", amount: String(orders.length) },
      { label: "Average Order Value", amount: fmtInrPdf(avgOrder) },
      {
        label: "GROSS REVENUE (Total Order Value)",
        amount: fmtInrPdf(summary.grossRevenue),
        bold: true,
        fill: [236, 253, 245],
        color: [4, 120, 87],
      },
      { label: "Less: Refunds & Cancelled Orders", amount: fmtInrPdf(-summary.totalRefunds), color: [185, 28, 28] },
      {
        label: "NET SALES REVENUE",
        amount: fmtInrPdf(summary.netSales),
        bold: true,
        fill: [244, 244, 246],
      },
    ]);
  } else if (reportType === "refunds") {
    const refundedOrders = orders.filter((o) => resolveOrderFinancials(o, gatewayFeePct).refundAmt > 0);
    const refundRate =
      summary.grossRevenue > 0
        ? Math.round((summary.totalRefunds / summary.grossRevenue) * 1000) / 10
        : 0;
    renderSummaryBlock("1. Refunds & Non-Refundable Gateway Fee Losses", [
      { label: "Total Orders in Period", amount: String(orders.length) },
      { label: "Refunded / Cancelled Orders Count", amount: String(refundedOrders.length) },
      { label: "Refund Rate (% of Gross Revenue)", amount: `${refundRate}%` },
      {
        label: "TOTAL REFUNDS RETURNED TO CUSTOMERS",
        amount: fmtInrPdf(summary.totalRefunds),
        bold: true,
        fill: [254, 242, 242],
        color: [185, 28, 28],
      },
      {
        label: `NON-REFUNDABLE GATEWAY FEE LOSS (Razorpay ${gatewayFeePct}% Lost)`,
        amount: fmtInrPdf(-summary.totalGatewayFees),
        bold: true,
        fill: [254, 226, 226],
        color: [153, 27, 27],
      },
    ]);
  }

  // Expenses Table
  if (reportType === "all" || reportType === "expenses") {
    ensureSpace(22);
    doc.setTextColor(20, 20, 24);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text(`2. Itemized Operating Expenses (${expenses.length} entries)`, margin, y);
    y += 4.5;

    const drawExpensesHeader = () => {
      doc.setFillColor(39, 39, 46);
      doc.rect(margin, y, contentWidth, 6.8, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.text("DATE", margin + 2, y + 4.7);
      doc.text("CATEGORY", margin + 25, y + 4.7);
      doc.text("DESCRIPTION / TITLE", margin + 52, y + 4.7);
      doc.text("NOTES", margin + 114, y + 4.7);
      doc.text("AMOUNT", pageWidth - margin - 2, y + 4.7, { align: "right" });
      y += 6.8;
    };

    drawExpensesHeader();

    if (expenses.length === 0) {
      ensureSpace(8);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(110, 110, 120);
      doc.text("No operating expenses recorded for this period.", margin + 2, y + 5);
      y += 8;
    } else {
      for (let i = 0; i < expenses.length; i++) {
        if (y + 6.5 > pageHeight - 16) {
          doc.addPage();
          y = 18;
          drawExpensesHeader();
        }
        const exp = expenses[i];
        if (i % 2 === 1) {
          doc.setFillColor(248, 248, 250);
          doc.rect(margin, y, contentWidth, 6.2, "F");
        }
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.2);
        doc.setTextColor(35, 35, 42);
        const expMonthLabel = exp.expense_date
          ? new Date(`${exp.expense_date.slice(0, 7)}-01`).toLocaleDateString("en-IN", {
              month: "short",
              year: "numeric",
            })
          : "-";
        doc.text(expMonthLabel, margin + 2, y + 4.3);
        doc.text(clipText(exp.category.toUpperCase(), 14), margin + 25, y + 4.3);
        doc.text(clipText(exp.title || "-", 34), margin + 52, y + 4.3);
        doc.text(clipText(exp.notes || "-", 24), margin + 114, y + 4.3);
        doc.setFont("helvetica", "bold");
        doc.text(fmtInrPdf(exp.amount), pageWidth - margin - 2, y + 4.3, { align: "right" });
        y += 6.2;
      }

      ensureSpace(7.5);
      doc.setFillColor(255, 247, 237);
      doc.rect(margin, y, contentWidth, 6.8, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.setTextColor(194, 65, 12);
      doc.text("Total Operating Expenses", margin + 2, y + 4.7);
      doc.text(fmtInrPdf(summary.totalOpEx), pageWidth - margin - 2, y + 4.7, { align: "right" });
      y += 10;
    }
  }

  // Orders Table
  if (reportType === "all" || reportType === "profits" || reportType === "revenue") {
    ensureSpace(22);
    doc.setTextColor(20, 20, 24);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    const secTitle =
      reportType === "revenue"
        ? `2. Order-by-Order Gross Revenue Ledger (${orders.length} orders)`
        : reportType === "profits"
        ? `2. Order-by-Order Profit, Gateway Fee & Margin Ledger (${orders.length} orders)`
        : `3. Order-by-Order Revenue, Refunds, Gateway Fees & Profit (${orders.length} orders)`;
    doc.text(secTitle, margin, y);
    y += 4.5;

    const drawOrdersHeader = () => {
      doc.setFillColor(39, 39, 46);
      doc.rect(margin, y, contentWidth, 6.8, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.8);
      doc.text("ORDER #", margin + 2, y + 4.7);
      doc.text("DATE", margin + 19, y + 4.7);
      doc.text("CUSTOMER", margin + 40, y + 4.7);
      doc.text("GROSS", margin + 104, y + 4.7, { align: "right" });
      doc.text("REFUND", margin + 125, y + 4.7, { align: "right" });
      if (reportType !== "revenue") {
        doc.text("COGS", margin + 145, y + 4.7, { align: "right" });
        doc.text("GW FEE", margin + 164, y + 4.7, { align: "right" });
        doc.text("PROFIT/(LOSS)", pageWidth - margin - 2, y + 4.7, { align: "right" });
      } else {
        doc.text("STATUS", margin + 150, y + 4.7);
        doc.text("NET SALE", pageWidth - margin - 2, y + 4.7, { align: "right" });
      }
      y += 6.8;
    };

    drawOrdersHeader();

    if (orders.length === 0) {
      ensureSpace(8);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(110, 110, 120);
      doc.text("No orders recorded for this period.", margin + 2, y + 5);
      y += 8;
    } else {
      for (let i = 0; i < orders.length; i++) {
        if (y + 6.5 > pageHeight - 16) {
          doc.addPage();
          y = 18;
          drawOrdersHeader();
        }
        const o = orders[i];
        const { refundAmt, costVal, gatewayFeeLoss, profit } = resolveOrderFinancials(o, gatewayFeePct);

        if (i % 2 === 1) {
          doc.setFillColor(248, 248, 250);
          doc.rect(margin, y, contentWidth, 6.2, "F");
        }

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.6);
        doc.setTextColor(35, 35, 42);
        doc.text(`#${o.id}`, margin + 2, y + 4.3);
        doc.text((o.created_at || "").slice(0, 10), margin + 19, y + 4.3);
        doc.text(clipText(o.customer_name || "Customer", 20), margin + 40, y + 4.3);
        doc.text(fmtInrPdf(o.total).replace("INR ", ""), margin + 104, y + 4.3, { align: "right" });
        doc.text(fmtInrPdf(refundAmt).replace("INR ", ""), margin + 125, y + 4.3, { align: "right" });

        if (reportType !== "revenue") {
          doc.text(fmtInrPdf(costVal).replace("INR ", ""), margin + 145, y + 4.3, { align: "right" });
          doc.text(fmtInrPdf(gatewayFeeLoss).replace("INR ", ""), margin + 164, y + 4.3, {
            align: "right",
          });
          doc.setFont("helvetica", "bold");
          doc.setTextColor(profit >= 0 ? 4 : 185, profit >= 0 ? 120 : 28, profit >= 0 ? 87 : 28);
          doc.text(fmtInrPdf(profit).replace("INR ", ""), pageWidth - margin - 2, y + 4.3, {
            align: "right",
          });
        } else {
          doc.text(clipText(o.status || "-", 14), margin + 150, y + 4.3);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(4, 120, 87);
          doc.text(fmtInrPdf(o.total - refundAmt).replace("INR ", ""), pageWidth - margin - 2, y + 4.3, {
            align: "right",
          });
        }
        y += 6.2;
      }
    }
  }

  // Refunds Table
  if (reportType === "refunds") {
    const refundedOrders = orders.filter(
      (o) => resolveOrderFinancials(o, gatewayFeePct).refundAmt > 0
    );
    ensureSpace(22);
    doc.setTextColor(20, 20, 24);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text(
      `2. Itemized Refunds & Non-Refundable Gateway Losses (${refundedOrders.length} orders)`,
      margin,
      y
    );
    y += 4.5;

    const drawRefundHeader = () => {
      doc.setFillColor(39, 39, 46);
      doc.rect(margin, y, contentWidth, 6.8, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.8);
      doc.text("ORDER #", margin + 2, y + 4.7);
      doc.text("DATE", margin + 19, y + 4.7);
      doc.text("CUSTOMER", margin + 40, y + 4.7);
      doc.text("REASON / STATUS", margin + 74, y + 4.7);
      doc.text("REFUNDED", margin + 152, y + 4.7, { align: "right" });
      doc.text("GATEWAY FEE LOST", pageWidth - margin - 2, y + 4.7, { align: "right" });
      y += 6.8;
    };

    drawRefundHeader();

    if (refundedOrders.length === 0) {
      ensureSpace(8);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(110, 110, 120);
      doc.text("No refunds or cancelled orders recorded for this period.", margin + 2, y + 5);
      y += 8;
    } else {
      for (let i = 0; i < refundedOrders.length; i++) {
        if (y + 6.5 > pageHeight - 16) {
          doc.addPage();
          y = 18;
          drawRefundHeader();
        }
        const o = refundedOrders[i];
        const { refundAmt, gatewayFeeLoss } = resolveOrderFinancials(o, gatewayFeePct);
        if (i % 2 === 1) {
          doc.setFillColor(248, 248, 250);
          doc.rect(margin, y, contentWidth, 6.2, "F");
        }
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.8);
        doc.setTextColor(35, 35, 42);
        doc.text(`#${o.id}`, margin + 2, y + 4.3);
        doc.text((o.created_at || "").slice(0, 10), margin + 19, y + 4.3);
        doc.text(clipText(o.customer_name || "Customer", 18), margin + 40, y + 4.3);
        doc.text(
          clipText(stripGatewayFeeTag(o.refund_reason) || o.status || "-", 26),
          margin + 74,
          y + 4.3
        );
        doc.text(fmtInrPdf(refundAmt).replace("INR ", ""), margin + 152, y + 4.3, { align: "right" });
        doc.setFont("helvetica", "bold");
        doc.setTextColor(185, 28, 28);
        doc.text(fmtInrPdf(-gatewayFeeLoss).replace("INR ", ""), pageWidth - margin - 2, y + 4.3, {
          align: "right",
        });
        y += 6.2;
      }

      ensureSpace(7.5);
      doc.setFillColor(254, 226, 226);
      doc.rect(margin, y, contentWidth, 6.8, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(153, 27, 27);
      doc.text("Total Refunds & Gateway Fee Loss", margin + 2, y + 4.7);
      doc.text(fmtInrPdf(summary.totalRefunds), margin + 152, y + 4.7, { align: "right" });
      doc.text(fmtInrPdf(-summary.totalGatewayFees), pageWidth - margin - 2, y + 4.7, {
        align: "right",
      });
      y += 8;
    }
  }

  // Page Footers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(230, 230, 235);
    doc.line(margin, pageHeight - 11, pageWidth - margin, pageHeight - 11);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(120, 120, 130);
    doc.text(
      `Zen PCs Accounting Copy (${meta.filePrefix} • ${clipText(periodLabel, 28)})`,
      margin,
      pageHeight - 6.5
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 6.5, { align: "right" });
  }

  doc.save(`ZenPCs-${meta.filePrefix}-${fileSlug}.pdf`);
}
