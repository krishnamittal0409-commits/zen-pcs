import { formatINR, getDiscountInfo } from "@/lib/pricing";

interface PriceTagProps {
  price: number;
  mrp?: number | null;
  priceClassName?: string;
}

export default function PriceTag({
  price,
  mrp,
  priceClassName = "text-xl font-black text-red-500",
}: PriceTagProps) {
  const { hasDiscount, mrp: resolvedMrp, discountPercent } = getDiscountInfo(price, mrp);

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className={priceClassName}>{formatINR(price)}</span>
      {hasDiscount && (
        <>
          <span className="text-xs text-zinc-500 line-through">
            {formatINR(resolvedMrp)}
          </span>
          <span className="rounded bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
            {discountPercent}% OFF
          </span>
        </>
      )}
    </div>
  );
}
