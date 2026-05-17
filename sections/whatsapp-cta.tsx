"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { whatsappNumbers } from "@/data/siteData";
import { MessageCircle, Phone, Shield, Truck, Sparkles } from "lucide-react";

export function WhatsappCta() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-16 sm:px-8 lg:px-10 lg:py-20"
    >
      {/* Section background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream to-[#f6eee3]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] shadow-[0_40px_120px_rgba(0,0,0,0.35)]"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1600&h=700&fit=crop&q=85"
            alt="Festive fashion background"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Dark layered overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f0f]/97 via-[#1a0f0f]/90 to-[#1a0f0f]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0f]/60 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[#781e2a]/15" />
          {/* Ambient glows */}
          <div className="absolute left-1/4 top-0 h-[300px] w-[300px] rounded-full bg-[#c59b58]/10 blur-[100px]" />
          <div className="absolute bottom-0 right-1/3 h-[200px] w-[400px] rounded-full bg-[#781e2a]/15 blur-[80px]" />
        </div>

        {/* Gold shimmer sweep */}
        <div className="absolute inset-0 shimmer-gold opacity-30 pointer-events-none" />

        {/* Content */}
        <div className="relative px-8 py-20 text-center sm:px-14 sm:py-24 lg:px-20">
          {/* Gold ornament */}
          <div className="mx-auto mb-8 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c59b58]/60" />
            <Sparkles className="h-4 w-4 text-[#c59b58]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c59b58]/60" />
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[0.42em] text-[#c59b58]">
            Order Your Favourite Style Today
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Get festive fashion with{" "}
            <span className="gold-gradient-text">easy WhatsApp</span>{" "}
            ordering
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
            Message us to reserve your favourite looks, confirm availability and
            receive fast local delivery support. Our team is ready to help you
            find the perfect outfit for every occasion.
          </p>

          {/* WhatsApp buttons */}
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {whatsappNumbers.map((item, i) => (
              <a
                key={item.number}
                href={`https://wa.me/${item.number}?text=Hi! I'd like to shop from VARIETY. Can you help me?`}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex min-w-[240px] items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-bold shadow-xl transition hover:scale-105 ${
                  i === 0
                    ? "bg-gradient-to-r from-[#c59b58] via-[#d4aa67] to-[#c59b58] text-[#1a0f0f] shadow-[#c59b58]/25 hover:shadow-[#c59b58]/40"
                    : "border border-[#c59b58]/35 bg-white/8 text-white backdrop-blur-sm hover:bg-[#c59b58]/20"
                }`}
              >
                <MessageCircle className="h-5 w-5" />
                {item.formatted}
              </a>
            ))}
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            {[
              { icon: Phone, label: "Instant Response" },
              { icon: Shield, label: "Secure Ordering" },
              { icon: Truck, label: "Fast Delivery" },
              { icon: Sparkles, label: "Free Style Advice" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/50 backdrop-blur-sm"
              >
                <Icon className="h-3.5 w-3.5 text-[#c59b58]/70" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
