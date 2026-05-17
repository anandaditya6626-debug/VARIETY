/*
 * data/categories.ts
 * ──────────────────────────────────────────
 * Edit this file to add, remove or update style categories.
 * IMAGE PATHS: place category images in /public/images/categories/
 */

export interface Category {
  category: "Women" | "Men" | "Kids";
  title: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    category: "Women",
    title: "Salwar Suits",
    description: "Festive and everyday salwar suits for all occasions.",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=1000&fit=crop&q=85",
  },
  {
    category: "Women",
    title: "Kurtis & Sets",
    description: "Comfortable printed kurtis for daily and party wear.",
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&h=1000&fit=crop&q=80",
  },
  {
    category: "Women",
    title: "Wedding Wear",
    description: "Lehengas and embroidered suits for special occasions.",
    image: "/images/photography/ruby-lehenga.png",
  },
  {
    category: "Women",
    title: "Party Wear",
    description: "Stylish ethnic outfits for celebrations and events.",
    image: "/images/photography/purple-anarkali.png",
  },
  {
    category: "Men",
    title: "Kurta Pajama",
    description: "Classic kurta sets for festivals and family occasions.",
    image: "/images/photography/ivory-kurta-men.png",
  },
  {
    category: "Men",
    title: "Festive Wear",
    description: "Sherwanis and ethnic suits for weddings and celebrations.",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&h=1000&fit=crop&q=80",
  },
  {
    category: "Kids",
    title: "Kids Ethnic Wear",
    description: "Bright and comfortable ethnic outfits for children.",
    image: "/images/photography/kids-kurta.png",
  },
  {
    category: "Kids",
    title: "Boys Kurta Sets",
    description: "Festive kurta sets for boys of all ages.",
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1000&fit=crop&q=80",
  },
];
