import type { Metadata } from "next";
import FadeInView from "@/components/effects/FadeInView";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the vibrant flavors and atmosphere of Charminar Indian Restaurant in San Diego.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #12060A 0%, #0D0D0F 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(201,162,39,0.3) 0%, transparent 60%)" }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <FadeInView delay={0.05}>
            <p className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold mb-4">
              Visual Experience
            </p>
          </FadeInView>
          <FadeInView delay={0.12}>
            <h1
              className="text-5xl md:text-7xl font-bold text-cream-100 leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              A Feast for
              <em className="text-gradient-gold not-italic block">the Eyes.</em>
            </h1>
          </FadeInView>
          <FadeInView delay={0.2}>
            <p
              className="text-cream-400/60 text-xl max-w-xl mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Before the first bite, there is the anticipation. 
              Explore the warmth, texture, and richness of Charminar.
            </p>
          </FadeInView>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-transparent to-charcoal-900" />
      </section>

      {/* Gallery */}
      <section className="bg-charcoal-900 py-16 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
