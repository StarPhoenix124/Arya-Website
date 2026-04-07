import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import FeaturedDishes from "@/components/home/FeaturedDishes";
import BrandStory from "@/components/home/BrandStory";
import SocialProof from "@/components/home/SocialProof";
import BiryaniSpotlight from "@/components/home/BiryaniSpotlight";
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
      <FeaturedDishes />
      <BrandStory />
      <BiryaniSpotlight />
      <SocialProof />
      <CateringPreview />
      <LocationPreview />
    </>
  );
}
