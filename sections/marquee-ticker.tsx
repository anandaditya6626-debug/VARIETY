"use client";

import { marqueeItems } from "@/data/siteData";

export function MarqueeTicker() {
  // Duplicate items to create seamless infinite loop
  const allItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative overflow-hidden border-y border-[#c59b58]/20 bg-[#1a0f0f] py-4">
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#1a0f0f] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#1a0f0f] to-transparent" />

      {/* Marquee track */}
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <span
            key={i}
            className="mx-8 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.28em] text-[#c59b58]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
