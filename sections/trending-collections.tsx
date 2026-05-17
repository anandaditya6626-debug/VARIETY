"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { whatsappNumbers } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/section-heading";
import { MessageCircle, Heart, Tag } from "lucide-react";
import { useState } from "react";

const tagColors: Record<string, string> = {
  Bestseller: "bg-[#781e2a]",
  "New Arrival": "bg-[#5f2e6a]",
  Trending: "bg-[#c59b58] text-[#1a0f0f]",
  "Family Favourite": "bg-[#2d6a4f]",
  Premium: "bg-gradient-to-r from-[#c59b58] to-[#d4aa67] text-[#1a0f0f]",
  "Wedding Pick": "bg-[#781e2a]",
  "Value Pack": "bg-[#2c3e50]",
  Festive: "bg-[#b5451b]",
};

export function TrendingCollections() {
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const toggleWishlist = (title: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  return (
    <section id="trending" className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      {/* Subtle warm glow */}
      <div className="absolute inset-0 warm-glow pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-[#f8eede] to-cream" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          title="Trending Now"
          description="Our handcrafted favourites — rich textures, festive charm, and everyday elegance at unbeatable prices."
          accent="Trending"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="group overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-soft transition-all duration-500 hover:shadow-cinematic hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden sm:h-80">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                />
                {/* Subtle gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                {/* Tag badge */}
                {product.tag && (
                  <div className="absolute left-3 top-3">
                    <span
                      className={`inline-block rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white shadow-lg ${tagColors[product.tag || ""] ?? "bg-[#781e2a]"}`}
                    >
                      {product.tag}
                    </span>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute right-3 bottom-3">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[9px] font-medium text-white/80 backdrop-blur-md">
                    <Tag className="h-2.5 w-2.5" />
                    {product.category}
                  </span>
                </div>

                {/* Wishlist button */}
                <button
                  onClick={() => toggleWishlist(product.title)}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-110"
                  aria-label="Add to wishlist"
                >
                  <Heart
                    className={`h-3.5 w-3.5 transition ${
                      wishlist.has(product.title)
                        ? "fill-[#781e2a] text-[#781e2a]"
                        : "text-charcoal/50"
                    }`}
                  />
                </button>
              </div>

              {/* Product info */}
              <div className="p-5">
                <h3 className="text-sm font-semibold leading-tight text-charcoal line-clamp-1">
                  {product.title}
                </h3>

                <div className="mt-2 flex items-center gap-2">
                  <p className="text-xl font-bold text-[#781e2a]">
                    {product.price}
                  </p>
                  {product.originalPrice && (
                    <p className="text-sm text-charcoal/35 line-through">
                      {product.originalPrice}
                    </p>
                  )}
                </div>

                <a
                  href={product.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1a0f0f] px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#781e2a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
