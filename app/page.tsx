import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { WhatsappFab } from "@/components/whatsapp-fab";
import { HeroSection } from "@/sections/hero";
import { MarqueeTicker } from "@/sections/marquee-ticker";
import { ShopByStyle } from "@/sections/shop-by-style";
import { Occasions } from "@/sections/occasions";
import { TrendingCollections } from "@/sections/trending-collections";
import { BrandStory } from "@/sections/brand-story";
import { WhyChooseUs } from "@/sections/why-choose-us";
import { Testimonials } from "@/sections/testimonials";
import { InstagramGallery } from "@/sections/instagram-gallery";
import { StoreLocations } from "@/sections/store-locations";
import { WhatsappCta } from "@/sections/whatsapp-cta";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream text-charcoal selection:bg-[#781e2a]/20 selection:text-charcoal">
      <Navbar />
      <main>
        {/* Cinematic full-bleed hero */}
        <HeroSection />

        {/* Festive marquee ticker */}
        <MarqueeTicker />

        {/* Collections with cinematic cards */}
        <ShopByStyle />

        {/* Dark occasion banners */}
        <Occasions />

        {/* Product cards with WhatsApp CTA */}
        <TrendingCollections />

        {/* Brand story editorial section */}
        <BrandStory />

        {/* Why choose us feature grid */}
        <WhyChooseUs />

        {/* Dark testimonials section */}
        <Testimonials />

        {/* Premium masonry gallery */}
        <InstagramGallery />

        {/* Dark store locations */}
        <StoreLocations />

        {/* WhatsApp CTA banner */}
        <WhatsappCta />
      </main>

      <Footer />
      <WhatsappFab />
    </div>
  );
}
