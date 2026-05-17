"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryImages } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/section-heading";
import { Instagram, Heart, Expand } from "lucide-react";

export function InstagramGallery() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      {/* Warm cream background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-[#f6eee3] to-cream" />
      <div className="absolute inset-0 warm-glow pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <SectionHeading
            title="Style Gallery"
            description="Peek into our latest fashion campaigns and style stories — curated for the modern Indian family."
            accent="@variety.fashion"
            centered
          />
        </div>

        {/* ── Masonry grid ── */}
        <div className="mt-14 columns-2 gap-4 sm:columns-3 lg:columns-4 xl:gap-5">
          {galleryImages.map((img, index) => (
            <motion.div
              key={`${img.src}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.4) }}
              className="group relative mb-4 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl shadow-soft"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={img.aspect === "tall" ? 900 : 600}
                className="w-full object-cover transition-all duration-700 ease-out group-hover:scale-108 group-hover:brightness-105"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/50 opacity-0 backdrop-blur-[3px] transition-all duration-500 group-hover:opacity-100">
                <div className="flex items-center gap-3">
                  <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-[#c59b58] hover:scale-110">
                    <Heart className="h-4 w-4" />
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-[#c59b58] hover:scale-110">
                    <Expand className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/80">
                  @variety.fashion
                </span>
              </div>

              {/* Permanent bottom shimmer */}
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* ── Instagram follow CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="mb-6 text-sm text-charcoal/50">
            Follow us for daily style inspiration, new arrivals & festive looks
          </p>
          <a
            href="https://www.instagram.com/varietyreadymade?igsh=eHM4dTI5dzF2eDNz"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-[#781e2a]/25 bg-white px-9 py-4 text-sm font-bold uppercase tracking-[0.2em] text-[#781e2a] shadow-soft transition hover:bg-[#781e2a] hover:text-white hover:shadow-cinematic hover:scale-105"
          >
            <Instagram className="h-4 w-4" />
            Follow @variety.fashion
          </a>
        </motion.div>
      </div>
    </section>
  );
}
