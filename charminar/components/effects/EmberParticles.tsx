"use client";

import { useEffect, useRef } from "react";

interface EmberProps {
  count?: number;
  className?: string;
}

export default function EmberParticles({ count = 18, className = "" }: EmberProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Build particle config once on mount
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 2 + Math.random() * 3,
    delay: Math.random() * 6,
    duration: 5 + Math.random() * 6,
    color: i % 3 === 0 ? "#E8C97A" : i % 3 === 1 ? "#E8732A" : "#F5A623",
    driftX: (Math.random() - 0.5) * 80,
    driftY: -(120 + Math.random() * 180),
  }));

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            bottom: "5%",
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            "--dx": `${p.driftX}px`,
            "--dy": `${p.driftY}px`,
            animation: `particle-drift ${p.duration}s ease-out ${p.delay}s infinite`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
