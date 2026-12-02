export interface DiscountInfo {
  hasDiscount: boolean;
  mrp: number;
  discountAmount: number;
  discountPercent: number;
}

export function getDiscountInfo(price: number, mrp?: number | null): DiscountInfo {
  if (!mrp || mrp <= price || price <= 0) {
    return {
      hasDiscount: false,
      mrp: mrp ?? price,
      discountAmount: 0,
      discountPercent: 0,
    };
  }
  const discountAmount = mrp - price;
  const discountPercent = Math.round((discountAmount / mrp) * 100);
  return {
    hasDiscount: discountPercent >= 1,
    mrp,
    discountAmount,
    discountPercent,
  };
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
