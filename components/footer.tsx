"use client";

import Link from "next/link";
import { Instagram, MapPin, MessageCircle, Heart, ArrowRight, Phone, Sparkles } from "lucide-react";
import { navLinks, whatsappNumbers } from "@/data/siteData";
import { storeLocations } from "@/data/locations";

const collections = [
  "Salwar Suits",
  "Kurtis & Sets",
  "Wedding Lehengas",
  "Kurta Pajama",
  "Festive Wear",
  "Kids Ethnic Wear",
];

const occasions = [
  "Diwali Collection",
  "Eid Special",
  "Wedding Season",
  "Family Functions",
  "Party Collection",
  "Daily Wear",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0e0707] text-white">
      {/* Gold top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c59b58]/50 to-transparent" />

      {/* Ambient glows */}
      <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-[#781e2a]/8 blur-[200px]" />
      <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-[#c59b58]/5 blur-[180px]" />

      {/* ── Upper footer ── */}
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">

          {/* ── Brand column ── */}
          <div className="space-y-7">
            {/* Logo */}
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#c59b58]" />
                <h3 className="font-serif text-3xl font-bold tracking-[0.14em] text-white">
                  VARIETY
                </h3>
              </div>
              <p className="mt-2 text-sm text-[#c59b58]">
                Your Family Fashion Destination
              </p>
            </div>

            <p className="max-w-xs text-sm leading-7 text-white/45">
              Celebrating warm festive style for men, women and kids with
              timeless ethnic fashion crafted for every Indian family occasion.
              From ₹350 to ₹6,000.
            </p>

            {/* WhatsApp numbers */}
            <div className="space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c59b58]/70">
                Order on WhatsApp
              </p>
              {whatsappNumbers.map((item) => (
                <a
                  key={item.number}
                  href={`https://wa.me/${item.number}?text=Hi! I'd like to shop at VARIETY.`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-white/55 transition hover:text-[#c59b58]"
                >
                  <MessageCircle className="h-4 w-4 text-[#c59b58]/60" />
                  {item.formatted}
                </a>
              ))}
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/varietyreadymade?igsh=eHM4dTI5dzF2eDNz"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition hover:border-[#c59b58]/40 hover:bg-[#c59b58]/10 hover:text-[#c59b58]"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${whatsappNumbers[0].number}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition hover:border-[#25D366]/40 hover:bg-[#25D366]/10 hover:text-[#25D366]"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`tel:${whatsappNumbers[0].formatted}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition hover:border-[#c59b58]/40 hover:bg-[#c59b58]/10 hover:text-[#c59b58]"
                aria-label="Call Us"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* ── Navigation ── */}
          <div>
            <h4 className="mb-7 text-[10px] font-bold uppercase tracking-[0.34em] text-[#c59b58]">
              Quick Links
            </h4>
            <div className="grid gap-3.5">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
                >
                  <ArrowRight className="h-3 w-3 text-[#c59b58]/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#c59b58]" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Collections ── */}
          <div>
            <h4 className="mb-7 text-[10px] font-bold uppercase tracking-[0.34em] text-[#c59b58]">
              Collections
            </h4>
            <div className="grid gap-3.5">
              {collections.map((item) => (
                <a
                  key={item}
                  href={`https://wa.me/${whatsappNumbers[0].number}?text=Hi! I'm looking for ${item}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
                >
                  <ArrowRight className="h-3 w-3 text-[#c59b58]/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#c59b58]" />
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* ── Stores ── */}
          <div>
            <h4 className="mb-7 text-[10px] font-bold uppercase tracking-[0.34em] text-[#c59b58]">
              Our Stores
            </h4>
            <div className="grid gap-3.5">
              {storeLocations.map((location) => (
                <div
                  key={location.name}
                  className="flex items-start gap-2 text-sm text-white/45"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c59b58]/50" />
                  <div>
                    <p className="font-medium text-white/60">{location.name}</p>
                    <p className="text-[11px] text-white/30">{location.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row sm:px-8 lg:px-12">
          <p className="text-xs text-white/22">
            © 2026 VARIETY. Crafted for Indian families and festive celebrations.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-white/22">
            <span>Made with</span>
            <Heart className="h-3 w-3 fill-[#781e2a] text-[#781e2a]" />
            <span>for Indian families</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
