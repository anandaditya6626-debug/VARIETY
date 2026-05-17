"use client";

import { motion } from "framer-motion";
import { reviews, trustLines } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/section-heading";
import { Quote } from "lucide-react";

const accentColors = [
  "border-[#781e2a]/25",
  "border-[#c59b58]/25",
  "border-[#5f2e6a]/25",
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[#120a0a]" />
      <div className="absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full bg-[#781e2a]/10 blur-[160px]" />
      <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-[#c59b58]/6 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <SectionHeading
            title="Why People Choose Us"
            description="A trusted local fashion store serving families across Dhanbad with affordable ethnic wear for every occasion."
            accent="From Our Customers"
            centered
            dark
          />
        </div>

        {/* ── Trust lines strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {trustLines.map((line) => (
            <span
              key={line}
              className="rounded-full border border-[#c59b58]/20 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c59b58] backdrop-blur-sm"
            >
              ✦ {line}
            </span>
          ))}
        </motion.div>

        {/* ── Review cards ── */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-[1.75rem] border bg-white/5 p-7 backdrop-blur-sm transition-all duration-500 hover:bg-white/8 ${accentColors[index % accentColors.length]}`}
            >
              {/* Decorative quote icon */}
              <div className="absolute right-5 top-5 text-[#c59b58]/8">
                <Quote className="h-14 w-14" />
              </div>

              {/* Review text */}
              <p className="relative mt-2 text-sm leading-7 text-white/70 italic">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Location tag */}
              <div className="mt-5 flex items-center gap-2">
                <div className="h-px flex-1 bg-white/8" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  {review.location}
                </span>
              </div>

              {/* Hover shimmer */}
              <div className="absolute inset-0 shimmer-gold opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
