"use client";

import { motion } from "framer-motion";
import { reasons } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  ShieldCheck,
  Sparkles,
  Users,
  Gift,
  MapPin,
  MessageCircle,
} from "lucide-react";

const icons = [ShieldCheck, Sparkles, Users, Gift, MapPin, MessageCircle] as const;

const iconBgs = [
  "from-[#781e2a]/15 to-[#c59b58]/15",
  "from-[#c59b58]/15 to-[#e8c67e]/10",
  "from-[#5f2e6a]/15 to-[#781e2a]/10",
  "from-[#781e2a]/15 to-[#5f2e6a]/10",
  "from-[#c59b58]/15 to-[#781e2a]/10",
  "from-[#5f2e6a]/15 to-[#c59b58]/15",
];

const iconColors = [
  "text-[#781e2a]",
  "text-[#c59b58]",
  "text-[#5f2e6a]",
  "text-[#781e2a]",
  "text-[#c59b58]",
  "text-[#5f2e6a]",
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      {/* Layered warm background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f3e8da] via-cream to-[#f3e8da]" />
      <div className="absolute inset-0 warm-glow pointer-events-none" />

      {/* Decorative ornament top */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <div className="h-px w-64 bg-gradient-to-r from-transparent via-[#c59b58]/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <SectionHeading
            title="Why Choose VARIETY"
            description="A premium local fashion brand with festive styling, family focus, and personalised support for every order."
            accent="Our Promise"
            centered
          />
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = icons[index] || ShieldCheck;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-black/5 bg-white p-8 shadow-soft transition-all duration-500 hover:shadow-cinematic hover:-translate-y-2"
              >
                {/* Shimmer on hover */}
                <div className="absolute inset-0 shimmer-gold opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none" />

                {/* Warm gradient bg on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#c59b58]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                {/* Gold accent top bar */}
                <div className="absolute left-0 top-0 h-1 w-0 rounded-t-[1.75rem] bg-gradient-to-r from-[#781e2a] to-[#c59b58] transition-all duration-500 group-hover:w-full" />

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${iconBgs[index]} transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${iconColors[index]}`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-charcoal">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/60">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom trust badges ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            "✦ Festive Specialists",
            "✦ Family First",
            "✦ Affordable Luxury",
            "✦ WhatsApp Ready",
            "✦ 6 City Stores",
          ].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-[#c59b58]/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#781e2a] shadow-soft"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
