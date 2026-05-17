import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description: string;
  accent?: string;
  centered?: boolean;
  dark?: boolean;
}

export function SectionHeading({
  title,
  description,
  accent,
  centered,
  dark,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", centered && "mx-auto text-center")}>
      {/* Gold decorative line */}
      <div
        className={cn(
          "mb-4 h-px w-14 bg-gradient-to-r from-[#c59b58] to-transparent",
          centered && "mx-auto w-24 from-transparent via-[#c59b58] to-transparent"
        )}
      />
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.36em] text-[#c59b58]">
        {accent ?? "New Arrivals"}
      </p>
      <h2
        className={cn(
          "font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          dark ? "text-white" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-5 text-sm leading-7 sm:text-base",
          dark ? "text-white/55" : "text-charcoal/58"
        )}
      >
        {description}
      </p>
    </div>
  );
}
