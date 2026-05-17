/*
 * data/products.ts
 * ──────────────────────────────────────────
 * Edit this file to add, remove or update products.
 * Each product links to a WhatsApp enquiry message.
 *
 * IMAGE PATHS: place product images in /public/images/products/
 */

const WA = "917908275357"; // WhatsApp number for product enquiries

export interface Product {
  id: string;
  title: string;
  image: string;
  category: "Women" | "Men" | "Kids";
  price: string;
  originalPrice?: string;
  tag?: string;
  collection: string;
  whatsappLink: string;
}

export const products: Product[] = [
  {
    id: "ruby-lehenga",
    title: "Embroidered Lehenga",
    image: "/images/photography/ruby-lehenga.png",
    category: "Women",
    price: "₹4,499",
    originalPrice: "₹5,500",
    tag: "Festive",
    collection: "Wedding Season",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Embroidered Lehenga.`,
  },
  {
    id: "ivory-kurta-men",
    title: "Silk Kurta Set",
    image: "/images/photography/ivory-kurta-men.png",
    category: "Men",
    price: "₹1,850",
    originalPrice: "₹2,400",
    tag: "New Arrival",
    collection: "Festive Collection",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Silk Kurta Set for Men.`,
  },
  {
    id: "purple-anarkali",
    title: "Anarkali Suit",
    image: "/images/photography/purple-anarkali.png",
    category: "Women",
    price: "₹3,950",
    originalPrice: "₹4,800",
    tag: "Trending",
    collection: "Festive Collection",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Anarkali Suit.`,
  },
  {
    id: "kids-kurta",
    title: "Kids Ethnic Kurta",
    image: "/images/photography/kids-kurta.png",
    category: "Kids",
    price: "₹749",
    originalPrice: "₹999",
    tag: "Family Pick",
    collection: "Kids Collection",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Kids Ethnic Kurta.`,
  },
  {
    id: "gold-saree",
    title: "Silk Saree",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop&q=85",
    category: "Women",
    price: "₹5,200",
    originalPrice: "₹6,500",
    tag: "Wedding",
    collection: "Wedding Season",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Silk Saree.`,
  },
  {
    id: "festive-sherwani",
    title: "Festive Sherwani",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=800&fit=crop&q=80",
    category: "Men",
    price: "₹4,800",
    originalPrice: "₹6,000",
    tag: "Wedding",
    collection: "Wedding Season",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Festive Sherwani.`,
  },
  {
    id: "cotton-kurti",
    title: "Cotton Kurti Set",
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80",
    category: "Women",
    price: "₹999",
    originalPrice: "₹1,299",
    tag: "Daily Wear",
    collection: "Casual Collection",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Cotton Kurti Set.`,
  },
  {
    id: "palazzo-set",
    title: "Palazzo Set",
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=800&fit=crop&q=80",
    category: "Women",
    price: "₹2,350",
    originalPrice: "₹2,999",
    tag: "Festive",
    collection: "Festive Collection",
    whatsappLink: `https://wa.me/${WA}?text=Hi! I'm interested in the Palazzo Set.`,
  },
];
