/*
 * data/gallery.ts
 * ──────────────────────────────────────────
 * Edit this file to add or remove gallery images.
 * IMAGE PATHS: place gallery images in /public/images/gallery/
 *
 * aspect: "tall" = portrait, "square" = square crop
 */

export interface GalleryImage {
  src: string;
  alt: string;
  aspect: "tall" | "square";
}

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=900&fit=crop&q=85",
    alt: "Embroidered lehenga",
    aspect: "tall",
  },
  {
    src: "/images/photography/ruby-lehenga.png",
    alt: "Festive lehenga",
    aspect: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80",
    alt: "Ethnic women's wear",
    aspect: "tall",
  },
  {
    src: "/images/photography/purple-anarkali.png",
    alt: "Anarkali suit",
    aspect: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=900&fit=crop&q=80",
    alt: "Men's ethnic wear",
    aspect: "tall",
  },
  {
    src: "/images/photography/kids-kurta.png",
    alt: "Kids ethnic outfit",
    aspect: "square",
  },
  {
    src: "/images/photography/ivory-kurta-men.png",
    alt: "Men's kurta set",
    aspect: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=600&fit=crop&q=80",
    alt: "Kids festive wear",
    aspect: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=700&fit=crop&q=85&crop=top",
    alt: "Bridal collection",
    aspect: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=900&fit=crop&q=80&crop=bottom",
    alt: "Festive fashion",
    aspect: "tall",
  },
];
