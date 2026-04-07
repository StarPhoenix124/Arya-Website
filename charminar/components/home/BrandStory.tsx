"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import FadeInView from "@/components/effects/FadeInView";
import ParallaxSection from "@/components/effects/ParallaxSection";

const spices = ["Saffron", "Cardamom", "Star Anise", "Fenugreek", "Kashmiri Chili", "Kewra"];

export default function BrandStory() {
  return (
    <section className="py-24 md:py-36 bg-charcoal-900 relative overflow-hidden">
      {/* Decorative gold lines */}
      <div className="absolute left-0 top-1/4 w-px h-1/2 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute right-0 top-1/4 w-px h-1/2 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — visual */}
          <FadeInView from="left">
            <ParallaxSection speed={0.2} direction="up">
              <div className="relative">
                {/* Main image frame */}
                <div
                  className="relative h-[500px] md:h-[580px] rounded-sm overflow-hidden gold-border-glow img-shine"
                  style={{
                    border: "1px solid rgba(201,162,39,0.25)",
                  }}
                >
                  {/* Placeholder — swap with real restaurant interior photo */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 40% 50%, #2A1020 0%, #1E0C13 40%, #0D0D0F 100%)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-15">
                    <svg viewBox="0 0 200 200" className="w-48 h-48">
                      <path
                        d="M100 160V100M100 100C100 100 95 60 85 45C78 33 72 28 72 15V5H78V1H72V-25H66V1H60V5H66V15C66 28 60 33 53 45C43 60 40 100 40 100H160C160 100 157 60 147 45C140 33 134 28 134 15V5H140V1H134V-25H128V1H122V5H128V15C128 28 122 33 115 45C105 60 100 100 100 100Z"
                        fill="rgba(201,162,39,0.3)"
                      />
                    </svg>
                  </div>
                  {/* Image placeholder note */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-gold-500/40 text-[10px] tracking-widest uppercase text-center">
                      {/* Restaurant image — replace with real photo */}
                    </div>
                  </div>
                </div>

                {/* Floating accent card */}
                <motion.div
                  className="absolute -bottom-8 -right-8 bg-charcoal-700 border border-gold-500/25 p-6 max-w-[200px] shadow-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <p className="text-gold-400 text-4xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>
                    15+
                  </p>
                  <p className="text-cream-400/60 text-xs leading-relaxed mt-1">
                    Years of Hyderabadi<br />craftsmanship in San Diego
                  </p>
                </motion.div>

                {/* Top accent */}
                <div
                  className="absolute -top-4 -left-4 w-16 h-16 border-t border-l border-gold-500/40"
                />
                <div
                  className="absolute -bottom-4 -right-4 w-16 h-16 border-b border-r border-gold-500/40"
                />
              </div>
            </ParallaxSection>
          </FadeInView>

          {/* Right — copy */}
          <div>
            <FadeInView delay={0.05}>
              <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold mb-4">
                Our Story
              </p>
            </FadeInView>

            <FadeInView delay={0.12}>
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-cream-100"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Roots in Hyderabad,
                <em className="text-gradient-gold not-italic block">
                  Heart in San Diego.
                </em>
              </h2>
            </FadeInView>

            <FadeInView delay={0.2}>
              <p
                className="text-cream-400/65 text-xl leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Charminar was born from a deep reverence for Hyderabadi tradition — 
                the slow dum method, the layered spice philosophy, and the belief that 
                food is the most honest expression of culture.
              </p>
            </FadeInView>

            <FadeInView delay={0.28}>
              <p className="text-cream-400/55 text-base leading-relaxed mb-8">
                Every dish we serve traces a lineage back to the kitchens of old Hyderabad, 
                where recipes were passed down with more care than most things in life. 
                We honor that lineage in every plate — from our slow-cooked biryanis sealed 
                in dum to our fiery kebabs fresh from the tandoor.
              </p>
            </FadeInView>

            {/* Spice tags */}
            <FadeInView delay={0.35}>
              <div className="flex flex-wrap gap-2 mb-8">
                {spices.map((spice) => (
                  <span
                    key={spice}
                    className="text-xs text-gold-600 border border-gold-700/30 px-3 py-1 rounded-sm"
                  >
                    {spice}
                  </span>
                ))}
              </div>
            </FadeInView>

            <FadeInView delay={0.42}>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-gold-400 hover:text-gold-300 transition-colors group text-sm tracking-widest uppercase font-semibold"
              >
                <span>Discover Our Story</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
}
