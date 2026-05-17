import { cn } from "@/lib/utils";
import * as React from "react";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full bg-ivory px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-charcoal/85 shadow-sm", className)}>
      {children}
    </span>
  );
}
