"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroImage, heroImageAlt, brandStats, marqueeItems } from "@/data/siteData";
import { Sparkles, ArrowDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#120a0a]"
    >
      {/* ── Full-bleed cinematic background image ── */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
          style={{ objectPosition: "center top" }}
        />
        {/* Multi-layer cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120a0a]/97 via-[#120a0a]/75 to-[#120a0a]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120a0a]/90 via-transparent to-[#120a0a]/40" />
        {/* Warm maroon glow at bottom-left */}
        <div className="absolute bottom-0 left-0 h-2/3 w-2/3 bg-gradient-to-tr from-[#781e2a]/30 via-[#781e2a]/05 to-transparent" />
        {/* Gold shimmer accent */}
        <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[#c59b58]/8 blur-[140px]" />
        <div className="absolute left-1/4 bottom-0 h-[300px] w-[600px] rounded-full bg-[#5f2e6a]/10 blur-[120px]" />
      </div>

      {/* ── Content Layer ── */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-28 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid w-full gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center xl:gap-20">

          {/* ═══ LEFT — Editorial typography + CTAs ═══ */}
          <div className="space-y-0">
            {/* Brand badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-3 rounded-full border border-[#c59b58]/35 bg-white/6 px-5 py-2.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#c59b58]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#c59b58]">
                Festive&nbsp;&middot;&nbsp;Elegant&nbsp;&middot;&nbsp;Family-Ready
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-8 font-serif text-[3.2rem] font-bold leading-[1.05] tracking-tight text-white sm:text-[4rem] lg:text-[5rem] xl:text-[5.5rem]"
            >
              Your
              <br />
              <span className="gold-gradient-text">Family</span>
              <br />
              Fashion
              <br />
              <span className="text-white/90">Destination</span>
            </motion.h1>

            {/* Ornament */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-8 flex items-center gap-4"
            >
              <div className="h-px w-10 bg-gradient-to-r from-[#c59b58] to-transparent" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/40">
                Since the beginning
              </span>
            </motion.div>

            {/* Subheading */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-7 max-w-[480px] text-base leading-8 text-white/65 sm:text-lg"
            >
              Stylish ethnic wear for every occasion — weddings, festivals,
              celebrations &amp; daily elegance. Curated for men, women &amp;
              kids with warm festive charm.
            </motion.p>

            {/* Audience pills */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-7 flex flex-wrap gap-2"
            >
              {["Women", "Men", "Kids"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/12 bg-white/7 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#collections"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c59b58] via-[#d4aa67] to-[#c59b58] px-9 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#1a0f0f] shadow-lg shadow-[#c59b58]/25 transition hover:shadow-[#c59b58]/40 hover:scale-105"
              >
                <Sparkles className="h-4 w-4" />
                Explore Collection
              </a>
              <a
                href="https://wa.me/917908275357"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/6 px-9 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:border-[#c59b58]/40 hover:bg-white/12"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order on WhatsApp
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={6}
              className="mt-14 grid grid-cols-4 gap-0 border-t border-white/10 pt-10"
            >
              {brandStats.map((stat, i) => (
                <div key={stat.label} className="relative pr-4">
                  {i > 0 && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-10 w-px bg-white/10" />
                  )}
                  <p className="pl-4 text-2xl font-bold text-[#c59b58] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 pl-4 text-[10px] uppercase tracking-[0.2em] text-white/40">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ═══ RIGHT — Cinematic image composition ═══ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="hidden lg:block"
          >
            <div className="relative h-[600px] xl:h-[680px]">
              {/* ── Main hero portrait ── */}
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
                <Image
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&h=900&fit=crop&q=85"
                  alt="Premium Indian ethnic fashion"
                  fill
                  priority
                  sizes="40vw"
                  className="object-cover object-center transition-transform duration-[6000ms] ease-out hover:scale-105"
                />
                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#120a0a]/80 via-[#120a0a]/10 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#781e2a]/15 to-transparent" />

                {/* Gold shimmer sweep */}
                <div className="absolute inset-0 shimmer-gold opacity-50 pointer-events-none" />

                {/* ── Floating bottom info card ── */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="rounded-2xl border border-white/15 bg-black/50 p-5 backdrop-blur-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[#c59b58]">
                          New Collection
                        </p>
                        <p className="mt-1 text-lg font-semibold text-white">
                          Festive Season 2026
                        </p>
                      </div>
                      <span className="rounded-full bg-[#c59b58]/15 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c59b58]">
                        New In
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="rounded-full bg-[#c59b58]/20 px-3 py-1 text-[10px] font-medium text-[#c59b58]">
                        Women
                      </span>
                      <span className="rounded-full bg-[#c59b58]/20 px-3 py-1 text-[10px] font-medium text-[#c59b58]">
                        Men
                      </span>
                      <span className="rounded-full bg-[#c59b58]/20 px-3 py-1 text-[10px] font-medium text-[#c59b58]">
                        Kids
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Floating price badge ── */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-8 top-1/4 z-10"
              >
                <div className="rounded-2xl border border-[#c59b58]/30 bg-[#1a0f0f]/90 p-4 backdrop-blur-xl shadow-xl">
                  <p className="text-[9px] uppercase tracking-widest text-[#c59b58]/70">
                    Starting from
                  </p>
                  <p className="text-2xl font-bold text-[#c59b58]">₹350</p>
                  <p className="text-[9px] text-white/40">to ₹6,000</p>
                </div>
              </motion.div>

              {/* ── Floating "Trusted" badge ── */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-6 top-16 z-10"
              >
                <div className="rounded-2xl border border-white/15 bg-[#1a0f0f]/80 p-4 backdrop-blur-xl shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#781e2a] to-[#c59b58] flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">6 Locations</p>
                      <p className="text-[9px] text-white/40">Across Dhanbad</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
          <ArrowDown className="h-4 w-4 text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
