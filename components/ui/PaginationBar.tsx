// components/ui/PaginationBar.tsx
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationBarProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
}

/** Compute compact visible page numbers with ellipsis markers ("..."). */
function buildPageSequence(current: number, totalPages: number): (number | "...")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: (number | "...")[] = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(totalPages - 1, current + 1);

  if (left > 2) pages.push("...");
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < totalPages - 1) pages.push("...");
  pages.push(totalPages);
  return pages;
}

/** Accessible numbered pagination bar with Previous/Next controls and item range summary. */
export default function PaginationBar({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  itemLabel = "items",
}: PaginationBarProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems === 0 || totalPages <= 1) return null;

  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, totalItems);
  const pages = buildPageSequence(safePage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-col gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-xs text-zinc-400">
        Showing <strong className="text-white">{start.toLocaleString("en-IN")}</strong>–
        <strong className="text-white">{end.toLocaleString("en-IN")}</strong> of{" "}
        <strong className="text-white">{totalItems.toLocaleString("en-IN")}</strong> {itemLabel}{" "}
        <span className="text-zinc-500">
          (Page {safePage} of {totalPages.toLocaleString("en-IN")})
        </span>
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </button>

        {pages.map((entry, idx) =>
          entry === "..." ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-xs font-semibold text-zinc-500">
              …
            </span>
          ) : (
            <button
              key={entry}
              type="button"
              onClick={() => onPageChange(entry)}
              aria-current={entry === safePage ? "page" : undefined}
              className={`min-w-[34px] rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                entry === safePage
                  ? "bg-red-600 text-white shadow-md shadow-red-950/50"
                  : "border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600 hover:text-white"
              }`}
            >
              {entry}
            </button>
          )
        )}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </nav>
  );
}
