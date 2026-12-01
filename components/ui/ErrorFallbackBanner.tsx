"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorFallbackBannerProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export default function ErrorFallbackBanner({
  title = "Could not load data",
  message,
  onRetry,
}: ErrorFallbackBannerProps) {
  return (
    <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-5 text-center sm:p-6">
      <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
      <p className="mt-1 text-xs text-zinc-400">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-500"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Try Again
        </button>
      )}
    </div>
  );
}
