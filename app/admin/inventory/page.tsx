// app/admin/inventory/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function AdminInventoryRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/admin?tab=inventory");
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-black text-zinc-400">
      <Loader2 className="h-8 w-8 animate-spin text-red-500" />
      <p className="text-xs uppercase tracking-widest text-zinc-400">
        Opening Warehouse Stock & Inventory Center…
      </p>
    </div>
  );
}
