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

  // Layered parallax
  const bgY        = useTransform(scrollYProgress, [0, 1], ["0%",   "40%"]);
  const silY       = useTransform(scrollYProgress, [0, 1], ["0%",   "20%"]);
  const textY      = useTransform(scrollYProgress, [0, 1], ["0%",   "18%"]);
  const contentOp  = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const overlayOp  = useTransform(scrollYProgress, [0, 0.6], [0.5, 0.92]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden flex items-center"
      aria-label="Hero section"
    >
      {/* ── Layer 1: deep bg radial gradient (slowest) ── */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div
          className="absolute inset-[-10%]"
          style={{
            background:
              "radial-gradient(ellipse at 60% 35%, #2A1020 0%, #12060A 30%, #0A0A0B 70%, #0D0D0F 100%)",
          }}
        />
        {/* Fine dot grid */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(201,162,39,0.6) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        {/* Diagonal subtle lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(201,162,39,1) 0, rgba(201,162,39,1) 1px, transparent 0, transparent 50%)",
            backgroundSize: "28px 28px",
          }}
        />
      </motion.div>

      {/* ── Layer 2: Charminar architectural silhouette (mid speed) ── */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl pointer-events-none"
        style={{ y: silY }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 900 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="xMidYMax meet"
        >
          {/* Main central tower */}
          <g opacity="0.12">
            {/* Base arch */}
            <rect x="390" y="280" width="120" height="100" fill="rgba(201,162,39,0.5)" />
            <path d="M390 280 Q450 220 510 280Z" fill="rgba(201,162,39,0.5)" />
            {/* Middle tier */}
            <rect x="405" y="180" width="90" height="105" fill="rgba(201,162,39,0.5)" />
            <path d="M405 180 Q450 140 495 180Z" fill="rgba(201,162,39,0.5)" />
            {/* Upper minaret bulb */}
            <rect x="420" y="100" width="60" height="85" fill="rgba(201,162,39,0.5)" />
            <ellipse cx="450" cy="95" rx="30" ry="20" fill="rgba(201,162,39,0.5)" />
            <path d="M443 65 L450 30 L457 65Z" fill="rgba(201,162,39,0.5)" />
            {/* Spire */}
            <line x1="450" y1="30" x2="450" y2="10" stroke="rgba(201,162,39,0.7)" strokeWidth="2" />
            <circle cx="450" cy="8" r="3" fill="rgba(201,162,39,0.7)" />

            {/* Left minaret */}
            <rect x="270" y="240" width="50" height="140" fill="rgba(201,162,39,0.35)" />
            <ellipse cx="295" cy="233" rx="25" ry="16" fill="rgba(201,162,39,0.35)" />
            <path d="M289 210 L295 180 L301 210Z" fill="rgba(201,162,39,0.35)" />
            <line x1="295" y1="178" x2="295" y2="162" stroke="rgba(201,162,39,0.5)" strokeWidth="1.5" />
            <circle cx="295" cy="161" r="2" fill="rgba(201,162,39,0.5)" />

            {/* Right minaret */}
            <rect x="580" y="240" width="50" height="140" fill="rgba(201,162,39,0.35)" />
            <ellipse cx="605" cy="233" rx="25" ry="16" fill="rgba(201,162,39,0.35)" />
            <path d="M599 210 L605 180 L611 210Z" fill="rgba(201,162,39,0.35)" />
            <line x1="605" y1="178" x2="605" y2="162" stroke="rgba(201,162,39,0.5)" strokeWidth="1.5" />
            <circle cx="605" cy="161" r="2" fill="rgba(201,162,39,0.5)" />

            {/* Far left minaret */}
            <rect x="120" y="300" width="36" height="80" fill="rgba(201,162,39,0.18)" />
            <ellipse cx="138" cy="295" rx="18" ry="12" fill="rgba(201,162,39,0.18)" />
            <path d="M133 278 L138 258 L143 278Z" fill="rgba(201,162,39,0.18)" />
            {/* Far right minaret */}
            <rect x="744" y="300" width="36" height="80" fill="rgba(201,162,39,0.18)" />
            <ellipse cx="762" cy="295" rx="18" ry="12" fill="rgba(201,162,39,0.18)" />
            <path d="M757 278 L762 258 L767 278Z" fill="rgba(201,162,39,0.18)" />

            {/* Connecting base wall */}
            <rect x="100" y="330" width="700" height="50" fill="rgba(201,162,39,0.12)" />
            <path
              d="M100 330 Q150 310 200 330 Q250 310 300 330 Q350 310 400 330 Q450 310 500 330 Q550 310 600 330 Q650 310 700 330 Q750 310 800 330"
              stroke="rgba(201,162,39,0.25)"
              strokeWidth="1"
              fill="none"
            />

            {/* Decorative windows/arches */}
            {[310, 370, 430, 490, 540].map((x, i) => (
              <path
                key={i}
                d={`M${x} 330 Q${x + 15} 310 ${x + 30} 330`}
                stroke="rgba(201,162,39,0.2)"
                strokeWidth="1"
                fill="rgba(201,162,39,0.05)"
              />
            ))}
          </g>

          {/* Ground glow */}
          <ellipse
            cx="450"
            cy="375"
            rx="280"
            ry="20"
            fill="rgba(201,162,39,0.06)"
            filter="url(#glow)"
          />
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>
        </svg>
      </motion.div>

      {/* ── Layer 3: overlay gradient ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: overlayOp }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/70 via-charcoal-900/30 to-charcoal-900/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/55 via-transparent to-charcoal-900/30" />
      </motion.div>

      {/* ── Layer 4: central warm glow ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "min(700px, 90vw)",
          height: "400px",
          background:
            "radial-gradient(ellipse at center, rgba(232,115,42,0.07) 0%, rgba(201,162,39,0.04) 40%, transparent 70%)",
          filter: "blur(40px)",
          animation: "glow-pulse 6s ease-in-out infinite",
        }}
      />

      {/* ── Steam + embers (above all bg) ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-[1]">
        <SteamEffect count={8} className="absolute bottom-0 left-0 right-0 h-full" />
        <div className="heat-wave" />
      </div>
      <EmberParticles count={22} className="z-[1]" />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 w-full"
        style={{ y: textY, opacity: contentOp }}
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold-500" />
              <span className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold">
                Hyderabadi · Authentic · San Diego
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold-500" />
            </div>
          </motion.div>

          {/* Headline — line by line reveal */}
          {[
            { text: "Bold Spice.", className: "text-cream-100", delay: 0.38 },
            { text: "Slow Warmth.", className: "text-gradient-gold", delay: 0.52 },
          ].map(({ text, className, delay }) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 0.75, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <h1
                className={`text-6xl md:text-8xl lg:text-9xl font-bold leading-[1.0] tracking-tight ${className}`}
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {text}
              </h1>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.67, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-semibold italic text-cream-300/65 mt-2 mb-8 leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              A Table Worth Remembering.
            </h1>
          </motion.div>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="text-cream-300/60 text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Where Hyderabad&apos;s depth meets San Diego&apos;s appetite — crafted with
            heat, hospitality, and the kind of flavor that lingers.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/menu" className="btn-gold group">
              <span className="flex items-center gap-2">
                Explore Menu
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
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

      {/* ── Scroll cue ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-400/35 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
