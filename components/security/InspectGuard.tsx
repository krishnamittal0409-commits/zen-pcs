// components/security/InspectGuard.tsx
"use client";

import { useEffect } from "react";

/**
 * Blocks right-click context menus and common DevTools / View-Source keyboard shortcuts
 * in production as a client-side deterrent against casual frontend inspection.
 */
export default function InspectGuard() {
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      const ctrlOrCmd = e.ctrlKey || e.metaKey;

      // Block F12
      if (e.key === "F12") {
        e.preventDefault();
        return;
      }

      // Block Ctrl+Shift+I / J / C and Cmd+Option+I / J / C
      if ((ctrlOrCmd && e.shiftKey && ["I", "J", "C"].includes(key)) || (e.metaKey && e.altKey && ["I", "J", "C"].includes(key))) {
        e.preventDefault();
        return;
      }

      // Block Ctrl+U / Cmd+U (View Page Source)
      if (ctrlOrCmd && key === "U") {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
