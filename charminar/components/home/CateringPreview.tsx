import Link from "next/link";
import { ArrowRight, Users, UtensilsCrossed, Star, Sparkles } from "lucide-react";
import FadeInView from "@/components/effects/FadeInView";

const occasions = [
  { icon: "💍", label: "Weddings" },
  { icon: "🎉", label: "Celebrations" },
  { icon: "🏢", label: "Corporate" },
  { icon: "🎊", label: "Private Events" },
  { icon: "🎂", label: "Birthdays" },
  { icon: "🎓", label: "Graduations" },
];

const highlights = [
  {
    icon: <Users size={20} className="text-gold-400" />,
    title: "Any Scale",
    text: "From intimate 20-person dinners to grand 500-guest celebrations — we have the capacity and experience.",
  },
  {
    icon: <UtensilsCrossed size={20} className="text-gold-400" />,
    title: "Full Service",
    text: "Setup, serving, and cleanup handled professionally so you can focus on your guests.",
  },
  {
    icon: <Star size={20} className="text-gold-400" />,
    title: "Custom Menus",
    text: "Tailored to your preferences — dietary requirements, cuisine style, and budget all considered.",
  },
  {
    icon: <Sparkles size={20} className="text-gold-400" />,
    title: "Proven Excellence",
    text: "Trusted by hundreds of San Diego families for weddings and milestone celebrations.",
  },
];

export default function CateringPreview() {
  return (
    <section className="py-24 md:py-36 bg-charcoal-800 relative overflow-hidden">
      {/* Background design element */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 40px,
            rgba(201,162,39,0.5) 40px,
            rgba(201,162,39,0.5) 41px
          )`,
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(30,12,19,0.7) 0%, rgba(17,17,19,0.4) 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <FadeInView delay={0.05}>
              <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold mb-4">
                Catering Services
              </p>
            </FadeInView>

            <FadeInView delay={0.12}>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight text-cream-100 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Make Your Event
                <em className="text-gradient-gold not-italic block">
                  Unforgettable.
                </em>
              </h2>
            </FadeInView>

            <FadeInView delay={0.2}>
              <p
                className="text-cream-400/60 text-xl leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Bring the warmth and flavors of Charminar to your celebration. Our catering team 
                delivers authentic Hyderabadi cuisine with the same precision and passion 
                we bring to every plate in our restaurant.
              </p>
            </FadeInView>

            {/* Occasions */}
            <FadeInView delay={0.28}>
              <div className="flex flex-wrap gap-3 mb-10">
                {occasions.map(({ icon, label }) => (
                  <span
                    key={label}
                    className="flex items-center gap-2 bg-charcoal-700/60 border border-gold-500/15 text-cream-300/70 text-xs px-4 py-2 rounded-sm"
                  >
                    <span>{icon}</span>
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </FadeInView>

            <FadeInView delay={0.36}>
              <div className="flex flex-wrap gap-4">
                <Link href="/catering" className="btn-gold">
                  <span className="flex items-center gap-2">
                    Inquire About Catering <ArrowRight size={14} />
                  </span>
                </Link>
                <a href="tel:+16194651000" className="btn-ghost-gold">
                  Call Us
                </a>
              </div>
            </FadeInView>
          </div>

          {/* Right — highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((h, i) => (
              <FadeInView key={h.title} delay={0.1 + i * 0.08} from="right">
                <div className="menu-card p-6 h-full">
                  <div className="mb-3">{h.icon}</div>
                  <h3
                    className="text-cream-200 font-semibold mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {h.title}
                  </h3>
                  <p className="text-cream-400/55 text-sm leading-relaxed">{h.text}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
