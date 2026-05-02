import type { Metadata } from "next";
import { Phone, Mail, ArrowRight, CheckCircle } from "lucide-react";
import FadeInView from "@/components/effects/FadeInView";
import SectionHeader from "@/components/shared/SectionHeader";
import CateringForm from "@/components/catering/CateringForm";
import SpiceMarquee from "@/components/effects/SpiceMarquee";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Charminar catering for weddings, corporate events, birthdays, and celebrations in San Diego. Authentic Hyderabadi cuisine for any scale.",
};

const packages = [
  {
    name: "Social Gathering",
    range: "20 – 80 guests",
    includes: ["Choice of 4–6 entrées", "2 appetizers", "2 breads", "Rice & Raita", "Serving staff"],
    ideal: "Birthdays, intimate gatherings, office lunches",
  },
  {
    name: "Grand Celebration",
    range: "80 – 250 guests",
    includes: [
      "Choice of 8–12 entrées",
      "Full appetizer spread",
      "Assorted breads",
      "Biryani station",
      "Dessert",
      "Full serving & cleanup staff",
      "Chafing dishes & setup",
    ],
    ideal: "Weddings, receptions, corporate galas, cultural events",
    highlighted: true,
  },
  {
    name: "Custom Feast",
    range: "250+ guests",
    includes: [
      "Fully custom menu",
      "Multiple stations",
      "Live chaat / kebab counter option",
      "Dedicated event coordinator",
      "Full service: setup, serving, breakdown",
    ],
    ideal: "Large weddings, conferences, community events",
  },
];

const whyUs = [
  "Authentic Hyderabadi recipes — no shortcuts, no compromises",
  "Experienced team that has catered 500+ events",
  "Full setup and cleanup — stress-free experience for you",
  "Custom menus to suit dietary needs and preferences",
  "Competitive pricing with transparent quotes",
  "Trusted by San Diego families for milestone celebrations",
];

const occasions = [
  { icon: "💍", name: "Weddings & Receptions" },
  { icon: "🎂", name: "Birthdays & Anniversaries" },
  { icon: "🏢", name: "Corporate Events" },
  { icon: "🎓", name: "Graduation Parties" },
  { icon: "🎊", name: "Festivals & Galas" },
  { icon: "🙏", name: "Religious Celebrations" },
  { icon: "🏡", name: "Private Dinners" },
  { icon: "🎉", name: "Baby Showers" },
];

export default function CateringPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #12060A 0%, #1E0C13 40%, #0D0D0F 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(ellipse at 70% 30%, rgba(201,162,39,0.3) 0%, transparent 60%)" }}
        />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <FadeInView delay={0.05}>
              <p className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold mb-4">
                Catering Services
              </p>
            </FadeInView>
            <FadeInView delay={0.12}>
              <h1
                className="text-5xl md:text-7xl font-bold text-cream-100 leading-tight mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Elevate Every
                <em className="text-gradient-gold not-italic block">Celebration.</em>
              </h1>
            </FadeInView>
            <FadeInView delay={0.2}>
              <p
                className="text-cream-400/65 text-xl leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                From intimate family dinners to 500-guest weddings — Charminar brings 
                authentic Hyderabadi flavor, professional service, and genuine warmth 
                to your most important moments.
              </p>
            </FadeInView>
            <FadeInView delay={0.28}>
              <div className="flex flex-wrap gap-4">
                <a href="#inquiry" className="btn-gold">
                  <span className="flex items-center gap-2">Get a Quote <ArrowRight size={14} /></span>
                </a>
                <a href="tel:+16194651000" className="btn-ghost-gold flex items-center gap-2">
                  <Phone size={14} /> Call Us
                </a>
              </div>
            </FadeInView>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-transparent to-charcoal-850" />
      </section>

      {/* Stats strip */}
      <div className="bg-charcoal-700/60 border-y border-gold-500/15">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-wrap justify-center md:justify-between gap-8">
            {[
              { value: "500+", label: "Events Catered" },
              { value: "15+", label: "Years Experience" },
              { value: "20–500+", label: "Guest Range" },
              { value: "100%", label: "Custom Menus" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p
                  className="text-gold-400 text-2xl font-bold"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {value}
                </p>
                <p className="text-cream-400/50 text-xs tracking-widest uppercase mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Occasions */}
      <section className="py-20 bg-charcoal-850">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInView>
            <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold text-center mb-8">
              We Cater For
            </p>
          </FadeInView>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {occasions.map((o, i) => (
              <FadeInView key={o.name} delay={i * 0.06} from="bottom">
                <div className="menu-card p-5 text-center">
                  <div className="text-3xl mb-3">{o.icon}</div>
                  <p className="text-cream-300/70 text-sm font-medium">{o.name}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Catering Packages"
            title="Built Around Your Event"
            subtitle="Every catering engagement is customized to your guest count, cuisine preferences, and occasion."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <FadeInView key={pkg.name} delay={i * 0.1} from="bottom">
                <div
                  className={`menu-card p-8 h-full flex flex-col relative ${
                    pkg.highlighted ? "border-gold-400/50 shadow-lg" : ""
                  }`}
                  style={
                    pkg.highlighted
                      ? {
                          background: "rgba(28,16,13,0.9)",
                          boxShadow: "0 0 40px rgba(201,162,39,0.12)",
                        }
                      : {}
                  }
                >
                  {pkg.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="badge-crown text-[10px] px-3 py-1">Most Popular</span>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3
                      className="text-cream-100 text-2xl font-bold mb-1"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {pkg.name}
                    </h3>
                    <p className="text-gold-500 text-sm">{pkg.range}</p>
                  </div>

                  <ul className="space-y-2.5 flex-1 mb-6">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-cream-400/65 text-sm">
                        <CheckCircle size={14} className="text-gold-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-gold-500/10">
                    <p className="text-cream-400/40 text-xs">
                      <strong className="text-cream-400/60">Ideal for:</strong> {pkg.ideal}
                    </p>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-charcoal-850">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <FadeInView delay={0.05}>
                <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold mb-4">
                  Why Charminar
                </p>
              </FadeInView>
              <FadeInView delay={0.12}>
                <h2
                  className="text-4xl font-bold text-cream-100 mb-8 leading-tight"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Food that makes the
                  <em className="text-gradient-gold not-italic block">whole room talk.</em>
                </h2>
              </FadeInView>
              <ul className="space-y-4">
                {whyUs.map((point, i) => (
                  <FadeInView key={point} delay={0.15 + i * 0.06} from="left">
                    <li className="flex gap-3 text-cream-400/65 text-sm leading-relaxed">
                      <CheckCircle size={16} className="text-gold-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  </FadeInView>
                ))}
              </ul>
            </div>

            {/* Contact quick panel */}
            <FadeInView delay={0.2} from="right">
              <div className="menu-card p-8">
                <h3
                  className="text-cream-100 text-2xl font-bold mb-6"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Get in Touch
                </h3>
                <div className="space-y-5">
                  <a
                    href="tel:+16194651000"
                    className="flex gap-4 items-center group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center border border-gold-500/30 rounded-sm group-hover:border-gold-400 transition-colors">
                      <Phone size={16} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-cream-200 text-sm font-semibold">Call Us</p>
                      <p className="text-cream-400/55 text-sm">(619) 465-1000</p>
                    </div>
                  </a>
                  <a
                    href="mailto:catering@charminarsd.com"
                    className="flex gap-4 items-center group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center border border-gold-500/30 rounded-sm group-hover:border-gold-400 transition-colors">
                      <Mail size={16} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-cream-200 text-sm font-semibold">Email Us</p>
                      <p className="text-cream-400/55 text-sm">catering@charminarsd.com</p>
                    </div>
                  </a>
                </div>
                <div className="mt-8 pt-6 border-t border-gold-500/10">
                  <p className="text-cream-400/50 text-xs leading-relaxed">
                    We respond to all catering inquiries within 24 hours. 
                    We recommend booking at least 2 weeks in advance for larger events.
                  </p>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-charcoal-800 border-y border-gold-500/10">
        <SpiceMarquee direction="right" speed={45} />
      </div>

      {/* Inquiry form */}
      <section id="inquiry" className="py-24 bg-charcoal-900 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            eyebrow="Request a Quote"
            title="Let's Plan Something Special"
            subtitle="Fill out the form below and our catering team will be in touch within 24 hours."
          />
          <CateringForm />
        </div>
      </section>
    </>
  );
}
