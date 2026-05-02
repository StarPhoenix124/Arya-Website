"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface FadeInViewProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  from?: "bottom" | "left" | "right" | "top" | "scale";
  once?: boolean;
}

const directionMap = {
  bottom: { y: 32, x: 0, scale: 1 },
  top: { y: -32, x: 0, scale: 1 },
  left: { x: -40, y: 0, scale: 1 },
  right: { x: 40, y: 0, scale: 1 },
  scale: { scale: 0.9, y: 0, x: 0 },
};

export default function FadeInView({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  from = "bottom",
  once = true,
}: FadeInViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-60px 0px" });
  const initial = { opacity: 0, ...directionMap[from] };
  const animate = inView
    ? { opacity: 1, y: 0, x: 0, scale: 1 }
    : initial;

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
