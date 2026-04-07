"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import SteamEffect from "@/components/effects/SteamEffect";
import EmberParticles from "@/components/effects/EmberParticles";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax layers
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.9]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden flex items-center"
      aria-label="Hero"
    >
      {/* ── Background image layer ── */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
      >
        {/* Replace with real food photography — ideally a biryani or full spread */}
        <div
          className="absolute inset-0 bg-charcoal-900"
          style={{
            background:
              "radial-gradient(ellipse at 60% 40%, #1E0C13 0%, #0D0D0F 50%, #0A0A0B 100%)",
          }}
        />
        {/* Subtle texture dots */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(201,162,39,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </motion.div>

      {/* ── Charminar silhouette (CSS art) ── */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl opacity-8 pointer-events-none">
        <svg viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full opacity-10">
          <path
            d="M400 300V180M400 180C400 180 395 120 380 100C370 85 360 80 360 60V40H370V30H360V0H350V30H340V40H350V60C350 80 340 85 330 100C315 120 310 180 310 180H490C490 180 485 120 470 100C460 85 450 80 450 60V40H460V30H450V0H440V30H430V40H440V60C440 80 430 85 420 100C405 120 400 180 400 180Z"
            fill="rgba(201,162,39,0.15)"
          />
          <path d="M200 300V220L220 200L240 220V300" stroke="rgba(201,162,39,0.08)" strokeWidth="2" fill="none" />
          <path d="M600 300V220L620 200L640 220V300" stroke="rgba(201,162,39,0.08)" strokeWidth="2" fill="none" />
          <rect x="180" y="200" width="440" height="6" fill="rgba(201,162,39,0.06)" />
        </svg>
      </div>

      {/* ── Overlay gradient ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: overlayOpacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/80 via-charcoal-900/40 to-charcoal-900/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/50 via-transparent to-charcoal-900/50" />
      </motion.div>

      {/* ── Warm glow center ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(232,115,42,0.08) 0%, rgba(201,162,39,0.04) 40%, transparent 70%)",
          filter: "blur(40px)",
          animation: "glow-pulse 5s ease-in-out infinite",
        }}
      />

      {/* ── Steam & embers ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
        <SteamEffect count={7} className="absolute bottom-0 left-0 right-0 h-full" />
        <div className="heat-wave" />
      </div>
      <EmberParticles count={20} className="bottom-0" />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 w-full"
        style={{ y: textY, opacity: contentOpacity }}
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gold-500" />
              <span className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold">
                Hyderabadi · Authentic · San Diego
              </span>
              <div className="h-px w-8 bg-gold-500" />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <span className="text-cream-100">Bold Spice.</span>
            <br />
            <span className="text-gradient-gold">Slow Warmth.</span>
            <br />
            <span className="text-cream-200/80 italic text-4xl md:text-5xl lg:text-6xl">
              A Table Worth Remembering.
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-cream-300/65 text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Where Hyderabad&apos;s depth meets San Diego&apos;s appetite — crafted with heat,
            hospitality, and the kind of flavor that lingers.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/menu" className="btn-gold">
              <span className="flex items-center gap-2">
                Explore Menu <ArrowRight size={14} />
              </span>
            </Link>
            <a
              href="https://www.charminarsd.com/order-online"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-gold"
            >
              Order Online
            </a>
            <Link href="/catering" className="btn-ghost-gold">
              Catering
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-400/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
