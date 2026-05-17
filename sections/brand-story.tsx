"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const pillars = [
  { number: "01", title: "Family First", desc: "Every collection is designed with your family in mind — warmth, style, and celebration woven into every piece." },
  { number: "02", title: "Authentic Craft", desc: "We source rich embroideries, premium fabrics, and heritage-inspired silhouettes that honour Indian artistry." },
  { number: "03", title: "Festive Always", desc: "From Diwali to weddings to everyday moments — VARIETY has the perfect ensemble for every occasion." },
];

export function BrandStory() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      {/* Light warm background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f6eee3] via-cream to-cream" />
      <div className="absolute inset-0 warm-glow pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* ── Left: Image composition ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {/* Primary large image */}
            <div className="relative overflow-hidden rounded-[2rem] shadow-cinematic">
              <Image
                src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&h=1000&fit=crop&q=80"
                alt="VARIETY Brand Story — Premium Indian Ethnic Fashion"
                width={800}
                height={1000}
                className="h-[520px] w-full object-cover"
              />
              {/* Warm overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0f]/50 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#781e2a]/15 to-transparent" />
            </div>

            {/* Floating secondary image */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-6 z-10 hidden sm:block"
            >
              <div className="overflow-hidden rounded-[1.25rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-4 border-cream">
                <Image
                  src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=280&h=320&fit=crop&q=80"
                  alt="Kids ethnic fashion — VARIETY"
                  width={280}
                  height={320}
                  className="h-44 w-40 object-cover"
                />
              </div>
            </motion.div>

            {/* Gold badge overlay */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -left-5 top-1/3 z-10 hidden sm:block"
            >
              <div className="rounded-2xl border border-[#c59b58]/30 bg-white px-5 py-4 shadow-cinematic">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#c59b58]">
                  Est. Kendwa
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-charcoal">
                  VARIETY
                </p>
                <p className="text-[9px] text-charcoal/40">
                  Your Family Fashion Store
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Story text ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Accent label */}
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-[#c59b58] to-transparent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.36em] text-[#c59b58]">
                Our Story
              </span>
            </div>

            <h2 className="font-serif text-4xl font-bold leading-tight tracking-tight text-charcoal sm:text-5xl">
              Dressed in Culture,
              <br />
              <span className="text-[#781e2a]">Rooted in Family.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-charcoal/60">
              VARIETY was born from a simple belief — every Indian family
              deserves to look extraordinary at every celebration. From the joy
              of Diwali to the grandeur of weddings, from everyday elegance to
              festive splendour, we curate collections that feel as warm as the
              moments they&apos;re worn for.
            </p>

            <p className="mt-4 text-base leading-8 text-charcoal/60">
              With stores across Kendwa, Bank More, Govindpur, Hirapur and
              beyond, we bring premium Indian ethnic fashion closer to you —
              from ₹350 to ₹6,000.
            </p>

            {/* Pillars */}
            <div className="mt-10 space-y-6">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.number}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="flex gap-5"
                >
                  <span className="mt-0.5 shrink-0 font-serif text-3xl font-bold text-[#c59b58]/25">
                    {p.number}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-charcoal">{p.title}</h4>
                    <p className="mt-1.5 text-sm leading-6 text-charcoal/55">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 flex items-center gap-4">
              <a
                href="https://wa.me/917908275357"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#781e2a] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#8c2439] hover:scale-105"
              >
                <Sparkles className="h-4 w-4" />
                Shop Our Collection
              </a>
              <a
                href="#locations"
                className="text-sm font-semibold text-[#781e2a] underline underline-offset-4 transition hover:text-[#c59b58]"
              >
                Find a Store
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
