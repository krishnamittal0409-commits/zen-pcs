// lib/invoice.ts
// Utility functions for professional Indian GST Tax Invoices

export function generateInvoiceNumber(orderId: number, dateStr?: string): string {
  const d = dateStr ? new Date(dateStr) : new Date();
  const year = d.getFullYear();
  const paddedId = String(orderId).padStart(5, "0");
  return `ZEN-INV-${year}-${paddedId}`;
}

export function resolveHSNCode(itemName: string): { code: string; desc: string } {
  const n = itemName.toLowerCase();

  if (n.includes("byop") || n.includes("assembly fee") || n.includes("service fee") || n.includes("technician")) {
    return { code: "9987 13", desc: "Assembly & Precision Integration Service" };
  }

  if (n.includes("ready pc") || n.includes("custom pc") || n.includes("build") || n.includes("gaming pc") || n.includes("zen-")) {
    return { code: "8471 49 00", desc: "Microcomputer / Automatic Data Processing Machine" };
  }

  if (n.includes("thermal paste") || n.includes("kpx") || n.includes("kryonaut") || n.includes("mx-4") || n.includes("mx-6") || n.includes("nt-h")) {
    return { code: "3824 99 99", desc: "Thermal Interface Compound (Chemical Prep)" };
  }

  if (
    n.includes("rtx") ||
    n.includes("radeon") ||
    n.includes("gpu") ||
    n.includes("geforce") ||
    n.includes("intel arc") ||
    n.includes("graphics card")
  ) {
    return { code: "8473 30 20", desc: "Graphic Processing Unit (Sub-assembly)" };
  }

  if (n.includes("ryzen") || n.includes("core i") || n.includes("core ultra") || n.includes("cpu") || n.includes("processor")) {
    return { code: "8542 31 00", desc: "Electronic Integrated Microprocessor (CPU)" };
  }

  if (n.includes("motherboard") || n.includes("b650") || n.includes("z790") || n.includes("z890") || n.includes("b860") || n.includes("b550") || n.includes("a620")) {
    return { code: "8473 30 10", desc: "Microcomputer Motherboard / Mainboard" };
  }

  if (n.includes("ddr4") || n.includes("ddr5") || n.includes("ram") || n.includes("memory kit") || n.includes("fury") || n.includes("vengeance")) {
    return { code: "8473 30 30", desc: "Solid State Dynamic Random Access Memory" };
  }

  if (n.includes("ssd") || n.includes("nvme") || n.includes("hdd") || n.includes("barracuda") || n.includes("samsung 990") || n.includes("sn850")) {
    return { code: "8471 70 20", desc: "Solid State Storage / Magnetic Disk Drive" };
  }

  if (n.includes("psu") || n.includes("power supply") || n.includes("seasonic") || n.includes("corsair rm") || n.includes("750w") || n.includes("850w") || n.includes("1000w")) {
    return { code: "8504 40 90", desc: "Static SMPS Power Converter Unit" };
  }

  if (n.includes("cooler") || n.includes("aio") || n.includes("liquid") || n.includes("ak620") || n.includes("noctua")) {
    return { code: "8414 59 30", desc: "Active Thermal Heat Sink & Fan Unit" };
  }

  return { code: "8473 30 90", desc: "Parts and Accessories of ADP Systems" };
}

export function parsePaymentMetadata(addressString: string = ""): {
  cleanAddress: string;
  paymentId?: string;
  orderRef?: string;
  paymentMode: string;
} {
  const parts = addressString.split(/\[Payment:\s*/i);
  const cleanAddress = (parts[0] || "")
    .replace(/\s*\[Warranty:\s*\{[\s\S]*?\}\s*\]/gi, "")
    .replace(/\s*\[CustomMsg:\s*"(?:\\.|[^"\\])*"\s*\]/g, "")
    .trim();

  let paymentId: string | undefined;
  let orderRef: string | undefined;
  let paymentMode = "Cash on Delivery / Pay on Installation";

  if (parts.length > 1) {
    const meta = parts[1];
    const payIdMatch = meta.match(/Payment ID:\s*([^\s\|\]]+)/i);
    const orderIdMatch = meta.match(/Order ID:\s*([^\s\|\]]+)/i);

    if (payIdMatch) paymentId = payIdMatch[1];
    if (orderIdMatch) orderRef = orderIdMatch[1];

    if (meta.toLowerCase().includes("razorpay") || meta.toLowerCase().includes("online")) {
      paymentMode = "Prepaid Online (Razorpay 256-Bit Encrypted)";
    }
  }

  return {
    cleanAddress: cleanAddress || "Customer Destination (White-Glove Pan-India)",
    paymentId,
    orderRef,
    paymentMode,
  };
}

// Convert INR number to Indian currency words
export function numberToIndianWords(num: number): string {
  const a = [
    "",
    "One ",
    "Two ",
    "Three ",
    "Four ",
    "Five ",
    "Six ",
    "Seven ",
    "Eight ",
    "Nine ",
    "Ten ",
    "Eleven ",
    "Twelve ",
    "Thirteen ",
    "Fourteen ",
    "Fifteen ",
    "Sixteen ",
    "Seventeen ",
    "Eighteen ",
    "Nineteen ",
  ];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  if (num === 0) return "Zero Rupees Only";

  const numStr = Math.round(num).toString();
  if (numStr.length > 9) return `Rupees ${num.toLocaleString("en-IN")} Only`;

  const n = ("000000000" + numStr).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return `Rupees ${num.toLocaleString("en-IN")} Only`;

  let str = "";
  // Crores
  str += Number(n[1]) !== 0 ? (a[Number(n[1])] || b[Number(n[1][0])] + " " + a[Number(n[1][1])]) + "Crore " : "";
  // Lakhs
  str += Number(n[2]) !== 0 ? (a[Number(n[2])] || b[Number(n[2][0])] + " " + a[Number(n[2][1])]) + "Lakh " : "";
  // Thousands
  str += Number(n[3]) !== 0 ? (a[Number(n[3])] || b[Number(n[3][0])] + " " + a[Number(n[3][1])]) + "Thousand " : "";
  // Hundreds
  str += Number(n[4]) !== 0 ? (a[Number(n[4])] || b[Number(n[4][0])] + " " + a[Number(n[4][1])]) + "Hundred " : "";
  // Tens / Units
  str += Number(n[5]) !== 0 ? (str !== "" ? "and " : "") + (a[Number(n[5])] || b[Number(n[5][0])] + " " + a[Number(n[5][1])]) : "";

  return "Rupees " + str.trim() + " Only";
}
