"use client";

import { motion } from "framer-motion";

const items = [
  "Saffron Biryani",
  "✦",
  "Guntur Chilies",
  "✦",
  "Cardamom",
  "✦",
  "Dum Cooking",
  "✦",
  "Star Anise",
  "✦",
  "Kashmiri Mirch",
  "✦",
  "Tandoor",
  "✦",
  "Fenugreek",
  "✦",
  "Hyderabadi Tradition",
  "✦",
  "Black Pepper",
  "✦",
  "Kewra Water",
  "✦",
  "Slow Fire",
  "✦",
];

interface SpiceMarqueeProps {
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}

export default function SpiceMarquee({
  direction = "left",
  speed = 40,
  className = "",
}: SpiceMarqueeProps) {
  const track = [...items, ...items, ...items];

  return (
    <div
      className={`relative overflow-hidden py-4 ${className}`}
      aria-hidden="true"
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-inherit to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-inherit to-transparent" />

      <motion.div
        className="flex gap-6 whitespace-nowrap"
        animate={{
          x: direction === "left" ? [`0%`, `-${100 / 3}%`] : [`-${100 / 3}%`, `0%`],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
      >
        {track.map((item, i) => (
          <span
            key={i}
            className={`text-xs tracking-[0.3em] uppercase select-none ${
              item === "✦"
                ? "text-gold-500 text-sm"
                : "text-cream-400/35 font-medium"
            }`}
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
