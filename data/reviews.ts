/*
 * data/reviews.ts
 * ──────────────────────────────────────────
 * Keep reviews short, honest, and believable.
 * Do NOT add fake names, fake photos, or inflated ratings.
 * Replace with real customer reviews when available.
 */

export interface Review {
  text: string;
  location: string;
}

export const reviews: Review[] = [
  {
    text: "Loved the festive collection. Good quality and reasonable prices.",
    location: "Kendwa",
  },
  {
    text: "Affordable and stylish outfits for the whole family.",
    location: "Bank More",
  },
  {
    text: "Great family shopping experience. Found everything in one place.",
    location: "Govindpur",
  },
];

/*
 * Trust lines shown in the "Why Choose Us" section.
 * Edit to reflect what VARIETY genuinely offers.
 */
export const trustLines: string[] = [
  "Trusted Local Fashion Store",
  "Festive Collections for Every Occasion",
  "Affordable Fashion for the Whole Family",
  "Stylish Ethnic Wear for Men, Women & Kids",
];
