import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import SpiceMarquee from "@/components/effects/SpiceMarquee";
import TrustStrip from "@/components/home/TrustStrip";
import FeaturedDishes from "@/components/home/FeaturedDishes";
import BrandStory from "@/components/home/BrandStory";
import SignatureDishScroll from "@/components/home/SignatureDishScroll";
import BiryaniSpotlight from "@/components/home/BiryaniSpotlight";
import SocialProof from "@/components/home/SocialProof";
import CateringPreview from "@/components/home/CateringPreview";
import LocationPreview from "@/components/home/LocationPreview";

export const metadata: Metadata = {
  title: "Charminar Indian Restaurant & Catering | Authentic Hyderabadi Cuisine San Diego",
  description:
    "Experience authentic Hyderabadi cuisine in San Diego — slow-cooked biryanis, fiery tandoor kebabs, and South Indian flavors crafted with heat, hospitality, and tradition at Charminar.",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Spice marquee + trust strip */}
      <div className="bg-charcoal-800 border-y border-gold-500/10">
        <SpiceMarquee />
      </div>
      <TrustStrip />

      <FeaturedDishes />
      <BrandStory />

      {/* Reverse marquee */}
      <div
        className="border-y border-gold-500/8"
        style={{ background: "linear-gradient(90deg, #0D0D0F, #12060A, #0D0D0F)" }}
      >
        <SpiceMarquee direction="right" speed={55} />
      </div>

      <SignatureDishScroll />
      <BiryaniSpotlight />
      <SocialProof />
      <CateringPreview />
      <LocationPreview />
    </>
  );
}
