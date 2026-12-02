// components/ui/MonthYearPicker.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

interface MonthYearPickerProps {
  /** Selected value: "YYYY-MM" or "all" (when allowAll is true). */
  value: string;
  onChange: (value: string) => void;
  allowAll?: boolean;
  allLabel?: string;
  className?: string;
}

/** Format "YYYY-MM" into "Month YYYY", or return "All Time" for "all". */
export function formatMonthYearDisplay(val: string, allLabel = "All Time"): string {
  if (!val || val === "all") return allLabel;
  const [y, m] = val.split("-");
  const date = new Date(Number(y), Number(m) - 1, 1);
  if (Number.isNaN(date.getTime())) return val;
  return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

/** Calendar-style Month & Year selector with zero day-level grid. */
export default function MonthYearPicker({
  value,
  onChange,
  allowAll = false,
  allLabel = "All Time",
  className = "",
}: MonthYearPickerProps) {
  const [open, setOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  const initialYear =
    value && value !== "all" && /^\d{4}-\d{2}$/.test(value)
      ? Number(value.slice(0, 4))
      : currentYear;
  const [browseYear, setBrowseYear] = useState<number>(initialYear);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  function handleSelectMonth(monthIdx: number) {
    const mm = String(monthIdx + 1).padStart(2, "0");
    onChange(`${browseYear}-${mm}`);
    setOpen(false);
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          if (!open && value && value !== "all" && /^\d{4}-\d{2}$/.test(value)) {
            setBrowseYear(Number(value.slice(0, 4)));
          }
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
          open
            ? "border-red-500 bg-zinc-950 text-white ring-1 ring-red-500/30"
            : "border-zinc-800 bg-zinc-950 text-white hover:border-zinc-600"
        }`}
      >
        <span className="flex items-center gap-2 truncate">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-red-500" />
          <span className="truncate">{formatMonthYearDisplay(value, allLabel)}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform ${
            open ? "rotate-180 text-red-400" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-40 mt-2 w-64 rounded-2xl border border-zinc-800 bg-zinc-950 p-3 shadow-2xl">
          {/* Year Navigator */}
          <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-2">
            <button
              type="button"
              onClick={() => setBrowseYear((y) => y - 1)}
              aria-label="Previous year"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm font-black tracking-wide text-white">{browseYear}</span>
            <button
              type="button"
              onClick={() => setBrowseYear((y) => y + 1)}
              aria-label="Next year"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* 12-Month Calendar Grid (No Days) */}
          <div className="grid grid-cols-3 gap-1.5">
            {MONTHS.map((label, idx) => {
              const ym = `${browseYear}-${String(idx + 1).padStart(2, "0")}`;
              const isSelected = value === ym;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleSelectMonth(idx)}
                  className={`rounded-xl py-2 text-xs font-bold transition ${
                    isSelected
                      ? "bg-red-600 text-white shadow-md shadow-red-950/50"
                      : "border border-zinc-800/70 bg-zinc-900/50 text-zinc-300 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {allowAll && (
            <button
              type="button"
              onClick={() => {
                onChange("all");
                setOpen(false);
              }}
              className={`mt-3 w-full rounded-xl border py-1.5 text-xs font-bold transition ${
                value === "all"
                  ? "border-red-500 bg-red-600/20 text-white"
                  : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
              }`}
            >
              {allLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
