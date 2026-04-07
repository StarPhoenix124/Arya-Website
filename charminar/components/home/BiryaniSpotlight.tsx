"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SteamEffect from "@/components/effects/SteamEffect";
import EmberParticles from "@/components/effects/EmberParticles";
import FadeInView from "@/components/effects/FadeInView";

export default function BiryaniSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-[70vh] flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #12060A 0%, #1E0C13 50%, #0D0D0F 100%)" }}
    >
      {/* Parallax background texture */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 50%, rgba(201,162,39,0.12) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-[-20%] opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,162,39,0.3) 60px, rgba(201,162,39,0.3) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(201,162,39,0.3) 60px, rgba(201,162,39,0.3) 61px)",
          }}
        />
      </motion.div>

      {/* Steam and embers */}
      <SteamEffect count={8} className="absolute bottom-0 left-0 right-0 h-48" />
      <EmberParticles count={12} />

      {/* Main glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px]"
        style={{
          background: "radial-gradient(ellipse, rgba(232,115,42,0.12) 0%, transparent 70%)",
          filter: "blur(50px)",
          animation: "glow-pulse 4s ease-in-out infinite",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
        <motion.div className="text-center max-w-3xl mx-auto" style={{ y: textY }}>
          <FadeInView delay={0.05}>
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gold-500/60" />
              <span className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold">
                The Signature
              </span>
              <div className="h-px w-12 bg-gold-500/60" />
            </div>
          </FadeInView>

          <FadeInView delay={0.12}>
            <h2
              className="text-5xl md:text-7xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              <span className="text-cream-100">The</span>{" "}
              <span className="text-gradient-sweep">Biryani.</span>
            </h2>
          </FadeInView>

          <FadeInView delay={0.22}>
            <p
              className="text-cream-300/65 text-xl md:text-2xl leading-relaxed mb-4"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Sealed in dum. Layered with saffron. Slow-cooked for hours.
            </p>
          </FadeInView>

          <FadeInView delay={0.3}>
            <p className="text-cream-400/50 text-base leading-relaxed mb-10 max-w-xl mx-auto">
              Our Hyderabadi biryani follows a centuries-old technique — marinated meat, 
              aged basmati, caramelized onions, and whole spices sealed together in dum 
              until every grain carries the full depth of flavor. There is no shortcut. 
              There never was.
            </p>
          </FadeInView>

          <FadeInView delay={0.38}>
            <Link
              href="/menu#biryanis"
              className="inline-flex items-center gap-3 btn-gold"
            >
              <span className="flex items-center gap-2">
                Order a Biryani <ArrowRight size={14} />
              </span>
            </Link>
          </FadeInView>
        </motion.div>
      </div>
    </section>
  );
}
