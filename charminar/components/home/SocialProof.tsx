"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { Star } from "lucide-react";
import FadeInView from "@/components/effects/FadeInView";

const stats = [
  { value: 5000, suffix: "+", label: "Guests Served Monthly" },
  { value: 4.9, suffix: "★", label: "Average Rating", isDecimal: true },
  { value: 15, suffix: "+", label: "Years of Craftsmanship" },
  { value: 95, suffix: "+", label: "Menu Items" },
];

const reviews = [
  {
    name: "Priya M.",
    rating: 5,
    text: "The Hyderabadi Biryani here is the closest I've come to tasting home. Rich, aromatic, perfectly spiced. Charminar is a gem in San Diego.",
    source: "Yelp",
  },
  {
    name: "James R.",
    rating: 5,
    text: "Absolutely incredible food. The Chicken Angara had the most beautiful smoky depth, and the Malai Kebab was silk on the tongue. Perfection.",
    source: "Google",
  },
  {
    name: "Samira K.",
    rating: 5,
    text: "We used Charminar for our wedding catering — every guest was raving. The professionalism, the flavors, the warmth. Truly unforgettable experience.",
    source: "Yelp",
  },
];

function CountUp({ target, suffix, isDecimal = false }: { target: number; suffix: string; isDecimal?: boolean }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    const step = (timestamp: number) => {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(isDecimal ? parseFloat((eased * target).toFixed(1)) : Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, isDecimal]);

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function SocialProof() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0D0D0F 0%, #12060A 50%, #0D0D0F 100%)" }}>
      {/* Gold line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-24">
          {stats.map((stat, i) => (
            <FadeInView key={stat.label} delay={i * 0.1} from="bottom">
              <div className="text-center">
                <p
                  className="text-gradient-gold text-4xl md:text-5xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  <CountUp target={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
                </p>
                <p className="text-cream-400/50 text-xs tracking-widest uppercase">
                  {stat.label}
                </p>
              </div>
            </FadeInView>
          ))}
        </div>

        {/* Reviews */}
        <FadeInView delay={0.1}>
          <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold text-center mb-4">
            What Guests Say
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-cream-100 text-center mb-12"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Flavor that speaks for itself.
          </h2>
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <FadeInView key={review.name} delay={0.1 + i * 0.08} from="bottom">
              <div className="menu-card p-7 relative">
                {/* Quote mark */}
                <div
                  className="absolute top-4 right-5 text-6xl text-gold-500/10 leading-none pointer-events-none"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, si) => (
                    <Star key={si} size={13} className="text-gold-400 fill-gold-400" />
                  ))}
                </div>

                <p
                  className="text-cream-300/75 text-base leading-relaxed mb-5"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-cream-200 text-sm font-semibold">{review.name}</span>
                  <span className="text-cream-400/40 text-xs">{review.source}</span>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
    </section>
  );
}
