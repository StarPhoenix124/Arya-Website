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
                  {/* Rich background */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 40% 50%, #2A1020 0%, #1E0C13 40%, #0D0D0F 100%)",
                    }}
                  />
                  {/* Dot grid overlay */}
                  <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage: "radial-gradient(circle, rgba(201,162,39,0.8) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                  {/* Central Charminar-inspired spice pot SVG */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 220 260" fill="none" className="w-56 h-56 opacity-20" xmlns="http://www.w3.org/2000/svg">
                      {/* Pot body */}
                      <ellipse cx="110" cy="195" rx="70" ry="14" fill="rgba(201,162,39,0.3)" />
                      <path d="M60 160 Q55 200 75 215 Q110 228 145 215 Q165 200 160 160Z" fill="rgba(201,162,39,0.15)" stroke="rgba(201,162,39,0.35)" strokeWidth="1"/>
                      {/* Pot belly */}
                      <path d="M58 120 Q50 160 60 160 H160 Q170 160 162 120Z" fill="rgba(201,162,39,0.12)" stroke="rgba(201,162,39,0.3)" strokeWidth="1"/>
                      {/* Rim */}
                      <ellipse cx="110" cy="120" rx="52" ry="10" fill="none" stroke="rgba(201,162,39,0.4)" strokeWidth="1.5"/>
                      {/* Handles */}
                      <path d="M58 130 Q38 130 38 148 Q38 160 58 155" stroke="rgba(201,162,39,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                      <path d="M162 130 Q182 130 182 148 Q182 160 162 155" stroke="rgba(201,162,39,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                      {/* Steam wisps */}
                      <path d="M90 110 Q86 90 90 72 Q94 54 88 38" stroke="rgba(201,162,39,0.25)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                      <path d="M110 108 Q106 86 110 68 Q114 50 108 32" stroke="rgba(201,162,39,0.2)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                      <path d="M130 110 Q134 90 130 72 Q126 54 132 38" stroke="rgba(201,162,39,0.22)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
                      {/* Decorative bands */}
                      <path d="M65 138 Q110 132 155 138" stroke="rgba(201,162,39,0.2)" strokeWidth="0.8" fill="none"/>
                      <path d="M63 148 Q110 142 157 148" stroke="rgba(201,162,39,0.15)" strokeWidth="0.8" fill="none"/>
                      {/* Saffron dots */}
                      <circle cx="90" cy="145" r="2" fill="rgba(245,166,35,0.3)"/>
                      <circle cx="110" cy="143" r="2.5" fill="rgba(245,166,35,0.25)"/>
                      <circle cx="130" cy="145" r="2" fill="rgba(245,166,35,0.3)"/>
                    </svg>
                  </div>
                  {/* Warm glow pulse */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "radial-gradient(ellipse at 50% 60%, rgba(232,115,42,0.06) 0%, transparent 65%)",
                      animation: "glow-pulse 5s ease-in-out infinite",
                    }}
                  />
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
