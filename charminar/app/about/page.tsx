import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeInView from "@/components/effects/FadeInView";
import SectionHeader from "@/components/shared/SectionHeader";
import ParallaxSection from "@/components/effects/ParallaxSection";
import SpiceGrid from "@/components/about/SpiceGrid";
import SpiceMarquee from "@/components/effects/SpiceMarquee";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn the story behind Charminar — authentic Hyderabadi cuisine born from passion, tradition, and a deep love of food in San Diego.",
};

const values = [
  {
    icon: "🔥",
    title: "Heat with Intent",
    text: "Every spice level is deliberate. Our Guntur chilis, black cardamom, and Kashmiri mirch are chosen for complexity — not just heat.",
  },
  {
    icon: "⏳",
    title: "The Slow Method",
    text: "Dum cooking cannot be rushed. Our biryanis take hours. Our gravies simmer through the afternoon. Time is the secret ingredient.",
  },
  {
    icon: "🌿",
    title: "Honest Ingredients",
    text: "We source fresh herbs daily and use whole spices where possible. Nothing prepackaged. Nothing generic. Flavor is in the sourcing.",
  },
  {
    icon: "🤝",
    title: "Generous Hospitality",
    text: "In Hyderabadi culture, a guest is a gift. We bring that warmth to every table — every plate is an act of hospitality.",
  },
];

const milestones = [
  { year: "2008", event: "Charminar opens its doors in San Diego — the first authentic Hyderabadi restaurant in the city." },
  { year: "2012", event: "Catering division launched. First wedding catering for 200 guests. Word spreads." },
  { year: "2015", event: "Expanded to a larger kitchen to meet the growing demand for dum biryani and catering orders." },
  { year: "2019", event: "Recognized as one of San Diego's top Indian restaurants by local food critics and Yelp reviewers." },
  { year: "2023", event: "Added 8 new menu items including Malai Kofta and Navratan Korma. Menu now 60+ dishes strong." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #12060A 0%, #0D0D0F 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(201,162,39,0.3) 0%, transparent 70%)" }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <FadeInView delay={0.05}>
            <p className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold mb-4">Our Story</p>
          </FadeInView>
          <FadeInView delay={0.12}>
            <h1
              className="text-5xl md:text-7xl font-bold text-cream-100 leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Roots in Hyderabad.
              <em className="text-gradient-gold not-italic block">Heart in San Diego.</em>
            </h1>
          </FadeInView>
          <FadeInView delay={0.2}>
            <p
              className="text-cream-400/65 text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Charminar began as a single, stubborn idea: that San Diego deserved a taste 
              of real Hyderabadi food — slow, layered, unapologetic.
            </p>
          </FadeInView>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-transparent to-charcoal-850" />
      </section>

      {/* Story */}
      <section className="py-24 bg-charcoal-850">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <ParallaxSection speed={0.2}>
              <div
                className="relative h-[500px] rounded-sm gold-border-glow img-shine"
                style={{ border: "1px solid rgba(201,162,39,0.2)" }}
              >
                <div
                  className="absolute inset-0 rounded-sm"
                  style={{ background: "radial-gradient(ellipse at 40% 40%, #2A1020 0%, #111113 80%)" }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <span
                    className="text-9xl font-bold text-gold-300"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    C
                  </span>
                </div>
                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-gold-500/40" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-gold-500/40" />
              </div>
            </ParallaxSection>

            {/* Copy */}
            <div className="space-y-6">
              <FadeInView delay={0.08}>
                <p
                  className="text-cream-300/75 text-xl leading-relaxed"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  The name Charminar comes from the iconic four-minaret monument in Hyderabad — 
                  a symbol of culture, history, and the city&apos;s Nizami grandeur. We chose it 
                  because it represents exactly what we aspire to: something timeless, 
                  something unmistakably Hyderabadi.
                </p>
              </FadeInView>
              <FadeInView delay={0.16}>
                <p className="text-cream-400/60 text-base leading-relaxed">
                  Our kitchen follows the same cooking philosophy practiced in the kitchens of 
                  old Hyderabadi homes — where dum cooking is a ritual, where biryani is a 
                  ceremony, and where hospitality is treated as seriously as the recipe itself.
                </p>
              </FadeInView>
              <FadeInView delay={0.24}>
                <p className="text-cream-400/60 text-base leading-relaxed">
                  We don&apos;t simplify our food for Western palates. We don&apos;t take shortcuts 
                  on marination time or spice sourcing. What you taste at Charminar is what 
                  people have tasted in Hyderabad for generations — with the same warmth, 
                  the same care, and the same unyielding commitment to depth of flavor.
                </p>
              </FadeInView>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="What We Believe"
            title="Our Philosophy"
            subtitle="Four principles that guide everything we cook and every guest we serve."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <FadeInView key={v.title} delay={i * 0.08} from="bottom">
                <div className="menu-card p-7 h-full">
                  <div className="text-3xl mb-4">{v.icon}</div>
                  <h3
                    className="text-cream-200 font-semibold text-lg mb-3"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-cream-400/55 text-sm leading-relaxed">{v.text}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-charcoal-850">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader eyebrow="Our Journey" title="Milestones" />
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <FadeInView key={m.year} delay={i * 0.08} from={i % 2 === 0 ? "left" : "right"}>
                  <div className={`flex gap-8 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`hidden md:block md:w-1/2 ${i % 2 === 0 ? "pr-12 text-right" : "pl-12 text-left"}`}>
                      <p
                        className="text-3xl font-bold text-gold-400"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {m.year}
                      </p>
                    </div>
                    {/* Dot */}
                    <div className="relative flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-gold-500 border-2 border-charcoal-850 z-10 shrink-0 mt-1" />
                    </div>
                    <div className={`flex-1 md:w-1/2 ${i % 2 === 0 ? "pl-4 md:pl-12" : "pr-0 md:pr-12"}`}>
                      <p className="text-gold-400 font-bold text-xl mb-2 md:hidden" style={{ fontFamily: "var(--font-playfair)" }}>{m.year}</p>
                      <p className="text-cream-400/65 text-sm leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                </FadeInView>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spice vocabulary */}
      <SpiceGrid />

      {/* Marquee */}
      <div className="bg-charcoal-900 border-y border-gold-500/10">
        <SpiceMarquee speed={50} />
      </div>

      {/* CTA */}
      <section className="py-20 bg-charcoal-900">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeInView>
            <h2
              className="text-3xl md:text-4xl font-bold text-cream-100 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Come experience the story yourself.
            </h2>
            <p
              className="text-cream-400/60 text-xl mb-8"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Every visit is a chapter in a story that started in old Hyderabad.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/menu" className="btn-gold">
                <span className="flex items-center gap-2">View Menu <ArrowRight size={14} /></span>
              </Link>
              <Link href="/contact" className="btn-ghost-gold">Find Us</Link>
            </div>
          </FadeInView>
        </div>
      </section>
    </>
  );
}
