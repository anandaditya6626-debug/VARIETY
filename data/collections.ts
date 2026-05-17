/*
 * data/collections.ts
 * ──────────────────────────────────────────
 * Edit this file to add or remove occasion/collection banners.
 * IMAGE PATHS: place collection images in /public/images/collections/
 */

export interface Collection {
  name: string;
  description: string;
  image: string;
  accent: string;
  emoji: string;
}

export const collections: Collection[] = [
  {
    name: "Diwali Collection",
    description: "Lehengas, salwar suits and silk sarees for the festival of lights.",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1400&h=700&fit=crop&q=85",
    accent: "from-amber-900/80 via-amber-900/40",
    emoji: "🪔",
  },
  {
    name: "Eid Collection",
    description: "Pastel and printed suits for Eid celebrations.",
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1000&h=700&fit=crop&q=80",
    accent: "from-emerald-900/80 via-emerald-900/40",
    emoji: "🌙",
  },
  {
    name: "Wedding Season",
    description: "Bridal lehengas, groom sherwanis and guest outfits.",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1000&h=700&fit=crop&q=80",
    accent: "from-rose-900/80 via-rose-900/40",
    emoji: "💍",
  },
  {
    name: "Family Functions",
    description: "Matching family outfits for gatherings and celebrations.",
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&h=700&fit=crop&q=80",
    accent: "from-violet-900/80 via-violet-900/40",
    emoji: "👨‍👩‍👧‍👦",
  },
  {
    name: "Party Collection",
    description: "Stylish ethnic wear for evening events and parties.",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1000&h=700&fit=crop&q=85&crop=bottom",
    accent: "from-fuchsia-900/80 via-fuchsia-900/40",
    emoji: "✨",
  },
  {
    name: "Daily Wear",
    description: "Comfortable kurtis and sets for everyday wear.",
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1000&h=700&fit=crop&q=80&crop=top",
    accent: "from-sky-900/80 via-sky-900/40",
    emoji: "☀️",
  },
];
