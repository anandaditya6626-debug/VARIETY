/*
 * data/siteData.ts
 * ──────────────────────────────────────────────────
 * Central config for VARIETY — Indian Ethnic Fashion.
 *
 * All content is split into focused files for easy editing:
 *   data/products.ts    — product catalogue
 *   data/categories.ts  — shop-by-style categories
 *   data/collections.ts — occasion / festive banners
 *   data/gallery.ts     — instagram-style gallery images
 *   data/reviews.ts     — customer reviews & trust lines
 *   data/locations.ts   — store locations
 *
 * Re-exported here so existing components continue to work
 * via a single import path.
 */

/* ── Re-exports from focused data files ─────────── */
export { products }              from "./products";
export type { Product }          from "./products";

export { categories }            from "./categories";
export type { Category }         from "./categories";

export { collections }           from "./collections";
export type { Collection }       from "./collections";

export { galleryImages }         from "./gallery";
export type { GalleryImage }     from "./gallery";

export { reviews, trustLines }   from "./reviews";
export type { Review }           from "./reviews";

export { storeLocations }        from "./locations";
export type { StoreLocation }    from "./locations";

/* ── Navigation ────────────────────────────────── */
export const navLinks = [
  { label: "Home",        href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Occasions",   href: "#occasions" },
  { label: "Trending",    href: "#trending" },
  { label: "Locations",   href: "#locations" },
  { label: "Contact",     href: "#contact" },
];

/* ── Contact ────────────────────────────────────── */
export const whatsappNumbers = [
  { number: "917908275357", formatted: "+91 79082 75357" },
  { number: "919635788959", formatted: "+91 96357 88959" },
];

/* ── Hero ───────────────────────────────────────── */
export const heroBadges = [
  "Festive Collections",
  "Wedding Wear",
  "Kids Fashion",
  "Affordable Pricing",
];

export const heroImage =
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1400&h=1800&fit=crop&q=85";
export const heroImageAlt = "Indian ethnic fashion collection";

export const heroSecondaryImage =
  "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80";

export const heroTertiaryImage =
  "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=500&fit=crop&q=80";

/* ── Marquee ticker ─────────────────────────────── */
export const marqueeItems = [
  "✦ New Festive Collection",
  "✦ Wedding Lehengas from ₹2,499",
  "✦ Kids Ethnic Wear from ₹350",
  "✦ Salwar Suits · Kurtis · Sarees",
  "✦ Men's Kurta Pajama Sets",
  "✦ Diwali Special Collection",
  "✦ Eid Collection Available",
  "✦ Family Fashion Store",
  "✦ 6 Locations Across Dhanbad",
  "✦ Order via WhatsApp",
];

/* ── Why Choose Us ──────────────────────────────── */
export const reasons = [
  {
    title: "Affordable Pricing",
    description: "Ethnic fashion starting from ₹350.",
  },
  {
    title: "Festive Collections",
    description: "Fresh seasonal looks for festivals, weddings and daily wear.",
  },
  {
    title: "Family Fashion Store",
    description: "Clothing for men, women and kids under one roof.",
  },
  {
    title: "Wedding & Festive Wear",
    description: "Curated outfits with quality fabrics for special occasions.",
  },
  {
    title: "6 Store Locations",
    description: "Stores across Kendwa, Bank More, Govindpur, Hirapur and more.",
  },
  {
    title: "WhatsApp Orders",
    description: "Easy ordering and enquiries directly on WhatsApp.",
  },
];

/* ── Brand stats (factual only) ─────────────────── */
export const brandStats = [
  { value: "₹350",  label: "Starting Price" },
  { value: "6",     label: "Store Locations" },
  { value: "3",     label: "Clothing Categories" },
  { value: "10+",   label: "Years in Business" },
];
