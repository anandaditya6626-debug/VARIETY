"use client";

import { MapPin, Clock, Phone, ArrowRight, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { storeLocations } from "@/data/locations";
import { SectionHeading } from "@/components/ui/section-heading";

const locationAccents = [
  "border-[#781e2a]/20 hover:border-[#781e2a]/40",
  "border-[#c59b58]/20 hover:border-[#c59b58]/40",
  "border-[#5f2e6a]/20 hover:border-[#5f2e6a]/40",
  "border-[#781e2a]/20 hover:border-[#781e2a]/40",
  "border-[#c59b58]/20 hover:border-[#c59b58]/40",
  "border-[#5f2e6a]/20 hover:border-[#5f2e6a]/40",
];

export function StoreLocations() {
  return (
    <section
      id="locations"
      className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-10 lg:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#120a0a]" />
      <div className="absolute left-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[#781e2a]/8 blur-[200px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#c59b58]/6 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:items-start">

          {/* ── Left: Heading + Hours ── */}
          <div>
            <SectionHeading
              title="Visit Our Stores"
              description="Walk into any of our warm, welcoming stores across the city. Experience our collections in person with personalised styling advice."
              accent="Locations"
              dark
            />

            {/* Hours card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-10 overflow-hidden rounded-[1.5rem] border border-[#c59b58]/20 bg-gradient-to-br from-[#1f1008] to-[#2b1a0f]"
            >
              {/* Gold top strip */}
              <div className="h-1 w-full bg-gradient-to-r from-[#781e2a] via-[#c59b58] to-[#781e2a]" />

              <div className="p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c59b58]/15 text-[#c59b58]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.22em] text-[#c59b58]">
                    Store Hours
                  </h4>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between border-b border-white/6 pb-3">
                    <span className="text-sm text-white/55">Monday – Saturday</span>
                    <span className="text-sm font-semibold text-white">10:00 AM – 9:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/6 pb-3">
                    <span className="text-sm text-white/55">Sunday</span>
                    <span className="text-sm font-semibold text-white">11:00 AM – 8:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/55">Festival Days</span>
                    <span className="text-sm font-semibold text-[#c59b58]">Open All Day ✦</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs text-white/35">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call ahead for special appointments</span>
                </div>

                <a
                  href="https://wa.me/917908275357?text=Hi! I'd like directions to the nearest VARIETY store."
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#c59b58]/15 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#c59b58] transition hover:bg-[#c59b58] hover:text-[#1a0f0f]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions on WhatsApp
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 text-xs italic text-white/30"
            >
              &ldquo;Your family fashion experience, always close to home.&rdquo;
            </motion.p>
          </div>

          {/* ── Right: Location cards grid ── */}
          <div className="grid gap-4 sm:grid-cols-2">
            {storeLocations.map((location, index) => (
              <motion.a
                key={location.name}
                href={location.mapsUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:bg-white/8 hover:-translate-y-1 ${locationAccents[index % locationAccents.length]}`}
              >
                {/* Shimmer on hover */}
                <div className="absolute inset-0 shimmer-gold opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none" />

                <div className="relative">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#c59b58]/12 text-[#c59b58] transition-transform duration-500 group-hover:scale-110">
                    <MapPin className="h-5 w-5 group-hover:animate-bounce" />
                  </div>

                  <h3 className="text-base font-bold text-white">
                    {location.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-white/35">
                    {location.address}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/55">
                    {location.details}
                  </p>

                  <div className="mt-4 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c59b58] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:gap-2.5">
                    <Navigation className="h-3 w-3" />
                    <span>Open in Maps</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
