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
  { year: "2025", event: "Expanded menu to 95+ dishes including new Family Feast combos, Desserts & Drinks. Charminar continues to grow." },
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
                {/* Dot grid */}
                <div
                  className="absolute inset-0 opacity-[0.06] rounded-sm"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(201,162,39,0.8) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                {/* Charminar silhouette — small variant */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 300 280" fill="none" className="w-64 h-64 opacity-15" xmlns="http://www.w3.org/2000/svg">
                    {/* Central tower */}
                    <rect x="130" y="190" width="40" height="90" fill="rgba(201,162,39,0.6)"/>
                    <path d="M130 190 Q150 160 170 190Z" fill="rgba(201,162,39,0.6)"/>
                    <rect x="138" y="120" width="24" height="75" fill="rgba(201,162,39,0.6)"/>
                    <path d="M138 120 Q150 95 162 120Z" fill="rgba(201,162,39,0.6)"/>
                    <rect x="143" y="70" width="14" height="55" fill="rgba(201,162,39,0.6)"/>
                    <ellipse cx="150" cy="67" rx="9" ry="6" fill="rgba(201,162,39,0.6)"/>
                    <path d="M147 55 L150 38 L153 55Z" fill="rgba(201,162,39,0.6)"/>
                    <line x1="150" y1="38" x2="150" y2="28" stroke="rgba(201,162,39,0.8)" strokeWidth="1.5"/>
                    <circle cx="150" cy="27" r="2.5" fill="rgba(201,162,39,0.8)"/>
                    {/* Left minaret */}
                    <rect x="74" y="210" width="18" height="70" fill="rgba(201,162,39,0.4)"/>
                    <ellipse cx="83" cy="206" rx="10" ry="7" fill="rgba(201,162,39,0.4)"/>
                    <path d="M79 193 L83 176 L87 193Z" fill="rgba(201,162,39,0.4)"/>
                    <line x1="83" y1="175" x2="83" y2="165" stroke="rgba(201,162,39,0.5)" strokeWidth="1"/>
                    <circle cx="83" cy="164" r="1.5" fill="rgba(201,162,39,0.5)"/>
                    {/* Right minaret */}
                    <rect x="208" y="210" width="18" height="70" fill="rgba(201,162,39,0.4)"/>
                    <ellipse cx="217" cy="206" rx="10" ry="7" fill="rgba(201,162,39,0.4)"/>
                    <path d="M213 193 L217 176 L221 193Z" fill="rgba(201,162,39,0.4)"/>
                    <line x1="217" y1="175" x2="217" y2="165" stroke="rgba(201,162,39,0.5)" strokeWidth="1"/>
                    <circle cx="217" cy="164" r="1.5" fill="rgba(201,162,39,0.5)"/>
                    {/* Connecting wall */}
                    <rect x="40" y="248" width="220" height="32" fill="rgba(201,162,39,0.15)"/>
                    <path d="M40 248 Q70 236 100 248 Q130 236 150 248 Q170 236 200 248 Q230 236 260 248" stroke="rgba(201,162,39,0.3)" strokeWidth="1" fill="none"/>
                    {/* Ground glow */}
                    <ellipse cx="150" cy="278" rx="90" ry="8" fill="rgba(201,162,39,0.05)" filter="url(#aglow)"/>
                    <defs><filter id="aglow"><feGaussianBlur stdDeviation="4"/></filter></defs>
                  </svg>
                </div>
                {/* Warm amber glow */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-sm"
                  style={{
                    background: "radial-gradient(ellipse at 50% 55%, rgba(201,162,39,0.06) 0%, transparent 60%)",
                    animation: "glow-pulse 6s ease-in-out infinite",
                  }}
                />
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
