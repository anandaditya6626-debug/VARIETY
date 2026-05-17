"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowRight } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export function ShopByStyle() {
  const featured = categories.slice(0, 2);
  const grid = categories.slice(2);

  return (
    <section id="collections" className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      {/* Warm ambient glow */}
      <div className="absolute inset-0 warm-glow pointer-events-none" />
      {/* Soft background texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-[#f8eede] to-cream opacity-80" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          title="Shop by Style"
          description="Discover premium looks for women, men and kids with rich textures, festive silhouettes, and elevated Indian detailing."
          accent="Our Collections"
        />

        {/* ── Featured large cards (top 2) ── */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {featured.map((style, index) => (
            <motion.article
              key={style.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="group relative cursor-pointer overflow-hidden rounded-[1.75rem] shadow-cinematic"
            >
              <div className="relative h-[440px] sm:h-[520px] overflow-hidden">
                <Image
                  src={style.image}
                  alt={style.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                {/* Base gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />
                {/* Maroon hover tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#781e2a]/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                {/* Gold shimmer */}
                <div className="absolute inset-0 shimmer-gold opacity-0 transition-opacity duration-700 group-hover:opacity-30" />
              </div>

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <span className="inline-block rounded-full border border-[#c59b58]/45 bg-black/35 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c59b58] backdrop-blur-md">
                  {style.category}
                </span>
                <h3 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                  {style.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/65">
                  {style.description}
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#c59b58] transition-all duration-300 group-hover:gap-3">
                  <span>Explore Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ── Secondary grid ── */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {grid.map((style, index) => (
            <motion.article
              key={style.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="group relative cursor-pointer overflow-hidden rounded-[1.5rem] shadow-cinematic"
            >
              <div className="relative h-[320px] overflow-hidden">
                <Image
                  src={style.image}
                  alt={style.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#781e2a]/35 via-transparent to-transparent opacity-0 transition-opacity duration-600 group-hover:opacity-100" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-block rounded-full border border-[#c59b58]/40 bg-black/35 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#c59b58] backdrop-blur-md">
                  {style.category}
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-white">
                  {style.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-white/55">
                  {style.description}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c59b58] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:gap-2.5">
                  <span>Shop Now</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
