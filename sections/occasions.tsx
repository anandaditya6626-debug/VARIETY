"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { collections } from "@/data/collections";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowRight, Sparkles } from "lucide-react";

export function Occasions() {
  const [featured, ...rest] = collections;

  return (
    <section id="occasions" className="relative overflow-hidden bg-[#120a0a] px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      {/* Ambient dark glow */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[#781e2a]/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#c59b58]/6 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          title="Shop by Occasion"
          description="Elevated fashion stories for each celebration — from Diwali glow to wedding season grandeur."
          accent="Occasions"
          dark
        />

        {/* ── Hero featured occasion ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          className="group relative mt-14 cursor-pointer overflow-hidden rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
        >
          <div className="relative h-[380px] sm:h-[500px] overflow-hidden">
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              sizes="100vw"
              className="object-cover object-center transition-transform duration-[1000ms] ease-out group-hover:scale-108"
            />
            {/* Deep cinematic overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#120a0a]/92 via-[#120a0a]/55 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120a0a]/70 via-transparent to-transparent" />
            <div className={`absolute inset-0 bg-gradient-to-r ${featured.accent} opacity-30`} />
            {/* Gold shimmer */}
            <div className="absolute inset-0 shimmer-gold opacity-20 pointer-events-none" />
          </div>

          <div className="absolute inset-0 flex items-center px-10 sm:px-14 lg:px-20">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c59b58]/30 bg-white/8 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c59b58] backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                {featured.emoji} Featured Collection
              </span>
              <h3 className="mt-6 font-serif text-4xl font-bold text-white sm:text-5xl lg:text-[3.5rem]">
                {featured.name}
              </h3>
              <p className="mt-5 max-w-md text-base leading-8 text-white/65 sm:text-lg">
                {featured.description}
              </p>
              <a
                href={`https://wa.me/917908275357?text=Hi! I'm interested in ${featured.name} collection`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#c59b58] to-[#d4aa67] px-8 py-3.5 text-sm font-bold text-[#1a0f0f] shadow-lg transition hover:scale-105 hover:shadow-[#c59b58]/30"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* ── Occasion cards grid ── */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((occasion, index) => (
            <motion.div
              key={occasion.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group relative cursor-pointer overflow-hidden rounded-[1.75rem] shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
            >
              <div className="relative h-[280px] sm:h-[320px] overflow-hidden">
                <Image
                  src={occasion.image}
                  alt={occasion.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/8" />
                <div className={`absolute inset-0 bg-gradient-to-t ${occasion.accent} to-transparent opacity-0 transition-opacity duration-600 group-hover:opacity-60`} />
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="mb-2 text-lg">{occasion.emoji}</span>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {occasion.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  {occasion.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#c59b58] transition-all duration-300 group-hover:gap-3">
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
