import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "VARIETY | Your Family Fashion Destination — Premium Indian Ethnic Wear",
  description:
    "Discover premium Indian ethnic wear for men, women, and kids. Festive salwar suits, kurtis, wedding lehengas, kurta pajama sets and kids ethnic wear starting from ₹350. Shop VARIETY — your family fashion destination across Kendwa, Bank More, Govindpur, Hirapur and more.",
  keywords: [
    "Indian ethnic wear",
    "festive fashion",
    "salwar suits",
    "kurtis",
    "lehenga",
    "kurta pajama",
    "wedding fashion India",
    "kids ethnic wear",
    "VARIETY fashion",
    "family fashion store",
    "Indian festive clothing",
    "ethnic wear Kendwa",
    "WhatsApp fashion order",
    "affordable Indian fashion",
    "Diwali collection",
    "Eid collection",
  ],
  openGraph: {
    title: "VARIETY | Your Family Fashion Destination",
    description:
      "Premium Indian ethnic fashion for men, women & kids. Festive collections, wedding wear, and everyday elegance starting from ₹350. 6 store locations.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "VARIETY | Your Family Fashion Destination",
    description:
      "Premium Indian ethnic fashion for men, women & kids. Starting from ₹350.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>

      </head>
      <body className="grain-overlay antialiased">{children}</body>
    </html>
  );
}
