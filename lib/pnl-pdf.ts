// lib/pnl-pdf.ts

export interface PdfOrderInput {
  id: number;
  total: number;
  status: string;
  customer_name: string | null;
  created_at: string;
  cost_price?: number | null;
  refund_amount?: number | null;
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
  periodLabel: string;
  fileSlug: string;
  summary: PdfSummaryInput;
  expenses: PdfExpenseInput[];
  orders: PdfOrderInput[];
}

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

/** Generate and download an accountant-ready A4 PDF statement for the selected period. */
export async function downloadPnlPdf({
  periodLabel,
  fileSlug,
  summary,
  expenses,
  orders,
}: GeneratePnlPdfOptions): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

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

  // Top Header Band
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
  doc.text("FINANCIAL PROFIT & LOSS STATEMENT (ACCOUNTING COPY)", margin, 21);
  doc.text(`Statement Period: ${clipText(periodLabel, 40)}`, margin, 27.5);

  const generatedAt = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  doc.text(`Generated: ${generatedAt}`, pageWidth - margin, 21, { align: "right" });
  doc.text(`Orders: ${orders.length}  |  Expenses: ${expenses.length}`, pageWidth - margin, 27.5, {
    align: "right",
  });

  y = 44;

  // Section 1: Summary P&L Table
  doc.setTextColor(20, 20, 24);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.text("1. Income, Gross Profit, Operating Expenses & Net Profit / Loss", margin, y);
  y += 5;

  const grossMarginPct =
    summary.netSales > 0 ? Math.round((summary.grossProfit / summary.netSales) * 1000) / 10 : 0;

  const summaryRows: Array<{
    label: string;
    amount: string;
    bold?: boolean;
    fill?: [number, number, number];
    color?: [number, number, number];
  }> = [
    { label: `Gross Revenue (${orders.length} orders)`, amount: fmtInrPdf(summary.grossRevenue) },
    { label: "Less: Customer Refunds & Cancelled Orders", amount: fmtInrPdf(-summary.totalRefunds), color: [185, 28, 28] },
    {
      label: "Net Sales Revenue",
      amount: fmtInrPdf(summary.netSales),
      bold: true,
      fill: [244, 244, 246],
    },
    { label: "Less: Hardware / Cost of Goods Sold (COGS)", amount: fmtInrPdf(-summary.totalCogs) },
    {
      label: `${summary.grossProfit >= 0 ? "Gross Profit" : "Gross Loss"} (Gross Margin: ${grossMarginPct}%)`,
      amount: fmtInrPdf(summary.grossProfit),
      bold: true,
      fill: summary.grossProfit >= 0 ? [236, 253, 245] : [254, 242, 242],
      color: summary.grossProfit >= 0 ? [4, 120, 87] : [185, 28, 28],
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
  ];

  for (const row of summaryRows) {
    ensureSpace(8);
    if (row.fill) {
      doc.setFillColor(row.fill[0], row.fill[1], row.fill[2]);
      doc.rect(margin, y, contentWidth, 7.2, "F");
    }
    doc.setDrawColor(225, 225, 230);
    doc.line(margin, y + 7.2, margin + contentWidth, y + 7.2);

    doc.setFont("helvetica", row.bold ? "bold" : "normal");
    doc.setFontSize(9.5);
    const col = row.color ?? [30, 30, 36];
    doc.setTextColor(col[0], col[1], col[2]);
    doc.text(row.label, margin + 2.5, y + 5);
    doc.text(row.amount, pageWidth - margin - 2.5, y + 5, { align: "right" });
    y += 7.2;
  }

  y += 8;

  // Section 2: Operating Expenses Breakdown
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
      doc.text(exp.expense_date || "-", margin + 2, y + 4.3);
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
    doc.text("Total Period Expenses", margin + 2, y + 4.7);
    doc.text(fmtInrPdf(summary.totalOpEx), pageWidth - margin - 2, y + 4.7, { align: "right" });
    y += 8;
  }

  y += 6;

  // Section 3: Order-by-Order Profit & Loss Ledger
  ensureSpace(22);
  doc.setTextColor(20, 20, 24);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.text(`3. Order-by-Order Revenue, Refunds, COGS & Profit (${orders.length} orders)`, margin, y);
  y += 4.5;

  const drawOrdersHeader = () => {
    doc.setFillColor(39, 39, 46);
    doc.rect(margin, y, contentWidth, 6.8, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("ORDER #", margin + 2, y + 4.7);
    doc.text("DATE", margin + 20, y + 4.7);
    doc.text("CUSTOMER", margin + 42, y + 4.7);
    doc.text("STATUS", margin + 78, y + 4.7);
    doc.text("GROSS", margin + 123, y + 4.7, { align: "right" });
    doc.text("REFUND", margin + 144, y + 4.7, { align: "right" });
    doc.text("COGS", margin + 165, y + 4.7, { align: "right" });
    doc.text("PROFIT/(LOSS)", pageWidth - margin - 2, y + 4.7, { align: "right" });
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
      const isCancelled = (o.status || "").toLowerCase().includes("cancel");
      const refundAmt =
        Number(o.refund_amount || 0) > 0
          ? Number(o.refund_amount || 0)
          : isCancelled
          ? o.total
          : 0;
      const costVal =
        o.cost_price !== undefined && o.cost_price !== null
          ? Number(o.cost_price)
          : isCancelled
          ? 0
          : Math.round(o.total * 0.85);
      const profit = o.total - refundAmt - costVal;

      if (i % 2 === 1) {
        doc.setFillColor(248, 248, 250);
        doc.rect(margin, y, contentWidth, 6.2, "F");
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.8);
      doc.setTextColor(35, 35, 42);
      doc.text(`#${o.id}`, margin + 2, y + 4.3);
      doc.text((o.created_at || "").slice(0, 10), margin + 20, y + 4.3);
      doc.text(clipText(o.customer_name || "Customer", 18), margin + 42, y + 4.3);
      doc.text(clipText(o.status || "-", 14), margin + 78, y + 4.3);
      doc.text(fmtInrPdf(o.total).replace("INR ", ""), margin + 123, y + 4.3, { align: "right" });
      doc.text(fmtInrPdf(refundAmt).replace("INR ", ""), margin + 144, y + 4.3, { align: "right" });
      doc.text(fmtInrPdf(costVal).replace("INR ", ""), margin + 165, y + 4.3, { align: "right" });

      doc.setFont("helvetica", "bold");
      doc.setTextColor(profit >= 0 ? 4 : 185, profit >= 0 ? 120 : 28, profit >= 0 ? 87 : 28);
      doc.text(fmtInrPdf(profit).replace("INR ", ""), pageWidth - margin - 2, y + 4.3, {
        align: "right",
      });

      y += 6.2;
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
      `Zen PCs Internal Accounting Statement (${clipText(periodLabel, 30)}) — Confidential`,
      margin,
      pageHeight - 6.5
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 6.5, { align: "right" });
  }

  doc.save(`ZenPCs-PnL-${fileSlug}.pdf`);
}
