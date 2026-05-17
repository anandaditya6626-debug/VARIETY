"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/data/siteData";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setIsOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-700",
        scrolled
          ? "bg-[#0e0707]/92 shadow-[0_4px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      {/* Gold bottom border on scroll */}
      <div
        className={cn(
          "absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c59b58]/30 to-transparent transition-opacity duration-700",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        {/* ── Logo ── */}
        <Link href="#home" className="group flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-[#c59b58] transition group-hover:rotate-12" />
          <span className="font-serif text-xl font-bold tracking-[0.2em] text-white transition group-hover:text-[#c59b58] sm:text-2xl">
            VARIETY
          </span>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActiveLink(item.href)}
              className={cn(
                "relative text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300",
                activeLink === item.href
                  ? "text-[#c59b58]"
                  : "text-white/65 hover:text-white"
              )}
            >
              {item.label}
              {/* Active underline */}
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-px bg-gradient-to-r from-[#c59b58] to-transparent transition-all duration-300",
                  activeLink === item.href ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </a>
          ))}
        </nav>

        {/* ── Desktop CTA ── */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://wa.me/917908275357?text=Hi! I'd like to shop at VARIETY."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#c59b58]/35 bg-[#c59b58]/12 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#c59b58] backdrop-blur-sm transition hover:bg-[#c59b58] hover:text-[#1a0f0f] hover:shadow-lg hover:shadow-[#c59b58]/20"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Order
          </a>
        </div>

        {/* ── Mobile menu button ── */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white backdrop-blur-sm transition hover:border-[#c59b58]/30 hover:bg-white/12 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.18 }}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden border-t border-white/8 bg-[#0e0707]/96 backdrop-blur-xl lg:hidden"
          >
            {/* Gold top accent */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c59b58]/40 to-transparent" />

            <div className="space-y-1 px-6 pb-8 pt-5">
              {navLinks.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.045, duration: 0.28 }}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-white/70 transition hover:bg-white/5 hover:text-[#c59b58]"
                  onClick={() => { setIsOpen(false); setActiveLink(item.href); }}
                >
                  <span className="h-px w-4 bg-[#c59b58]/40" />
                  {item.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.045 + 0.05 }}
                className="pt-4"
              >
                <a
                  href="https://wa.me/917908275357?text=Hi! I'd like to shop at VARIETY."
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#c59b58] to-[#d4aa67] px-6 py-4 text-sm font-bold text-[#1a0f0f] shadow-lg"
                  onClick={() => setIsOpen(false)}
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
