"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Crown, Flame } from "lucide-react";
import Link from "next/link";

// The most visual/compelling dishes for horizontal spotlight
const dishes = [
  {
    id: "bry-02",
    name: "Chicken Biryani",
    desc: "Saffron basmati. Slow dum. Caramelized onions. This is the one.",
    price: "$18.99",
    tags: ["Signature"],
    gradient: "from-amber-950 via-orange-950 to-amber-900",
    accent: "#E8C97A",
    number: "01",
  },
  {
    id: "nvs-06",
    name: "Chicken Angara",
    desc: "Smoky. Fiery. Cooked over live flame for roasted masala depth.",
    price: "$15.99",
    tags: ["Hot", "Signature"],
    gradient: "from-red-950 via-rose-950 to-red-900",
    accent: "#EF5350",
    number: "02",
  },
  {
    id: "tk-01",
    name: "Tandoori Chicken",
    desc: "Clay oven. Sour-cream marinade. Char and silk in every bite.",
    price: "$15.99",
    tags: ["Signature", "GF"],
    gradient: "from-orange-950 via-amber-950 to-orange-900",
    accent: "#E8732A",
    number: "03",
  },
  {
    id: "ve-08",
    name: "Palak Paneer",
    desc: "Velvet spinach gravy. House-made paneer. A study in restraint.",
    price: "$16.99",
    tags: ["Signature", "GF", "Veg"],
    gradient: "from-emerald-950 via-green-950 to-emerald-900",
    accent: "#66BB6A",
    number: "04",
  },
  {
    id: "nvs-13",
    name: "Bhunawa Mutton",
    desc: "Slow-roasted spring lamb. Thick masala. Hours in the making.",
    price: "$18.99",
    tags: ["Signature", "GF"],
    gradient: "from-stone-900 via-zinc-950 to-stone-900",
    accent: "#C9A227",
    number: "05",
  },
  {
    id: "nve-07",
    name: "Dhaba Chicken",
    desc: "Roadside boldness. Earthy spices. Rustic tradition on a plate.",
    price: "$16.99",
    tags: ["Hot", "Signature"],
    gradient: "from-yellow-950 via-amber-950 to-yellow-900",
    accent: "#F5A623",
    number: "06",
  },
];

export default function SignatureDishScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0D0D0F 0%, #111113 100%)" }}
    >
      {/* Top border */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />

      {/* Header */}
      <motion.div
        className="max-w-7xl mx-auto px-6 mb-12 md:mb-16"
        style={{ y: headerY }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold mb-3">
              Chef&apos;s Selection
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-cream-100"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Signature{" "}
              <em className="text-gradient-gold not-italic">Plates.</em>
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-gold-500/70 hover:text-gold-400 text-xs tracking-widest uppercase font-semibold transition-colors flex items-center gap-2 group shrink-0"
          >
            Full Menu
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </Link>
        </div>
      </motion.div>

      {/* Horizontal scroll track */}
      <div className="relative">
        {/* Desktop: horizontal scroll */}
        <div className="hidden md:flex gap-5 overflow-x-auto pb-4 px-6 max-w-none hide-scrollbar">
          {dishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>
        {/* Mobile: vertical grid */}
        <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 px-6">
          {dishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DishCard({
  dish,
  index,
}: {
  dish: (typeof dishes)[0];
  index: number;
}) {
  return (
    <motion.div
      className="group relative shrink-0 w-72 md:w-80 cursor-pointer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.07, duration: 0.55 }}
      whileHover={{ y: -6 }}
    >
      {/* Card */}
      <div
        className="rounded-sm overflow-hidden border transition-all duration-400"
        style={{
          borderColor: `${dish.accent}22`,
          background: "rgba(16,16,18,0.9)",
        }}
      >
        {/* Image area */}
        <div
          className={`relative h-56 bg-gradient-to-br ${dish.gradient} overflow-hidden`}
        >
          {/* Number */}
          <div
            className="absolute top-4 left-4 text-5xl font-bold leading-none select-none"
            style={{
              color: `${dish.accent}18`,
              fontFamily: "var(--font-playfair)",
            }}
          >
            {dish.number}
          </div>

          {/* Real image swap point */}
          {/* <Image src={`/images/dishes/${dish.id}.jpg`} alt={dish.name} fill className="object-cover" /> */}

          {/* Atmospheric glow */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 60% 60%, ${dish.accent}15 0%, transparent 65%)`,
            }}
          />

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-charcoal-900/90 to-transparent" />

          {/* Tag badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-1.5 items-end">
            {dish.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 text-[9px] tracking-wider px-2 py-0.5 rounded-sm font-semibold uppercase"
                style={{
                  background: `${dish.accent}18`,
                  border: `1px solid ${dish.accent}40`,
                  color: dish.accent,
                }}
              >
                {tag === "Signature" && <Crown size={8} />}
                {tag === "Hot" && <Flame size={8} />}
                {tag}
              </span>
            ))}
          </div>

          {/* Hover shimmer */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, transparent 40%, ${dish.accent}08 50%, transparent 60%)`,
                animation: "shimmer-slide 1.5s ease-in-out",
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3
              className="text-cream-200 text-lg font-bold leading-tight group-hover:text-gold-300 transition-colors"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {dish.name}
            </h3>
            <span
              className="font-bold text-base shrink-0"
              style={{ color: dish.accent, fontFamily: "var(--font-playfair)" }}
            >
              {dish.price}
            </span>
          </div>
          <p className="text-cream-400/55 text-sm leading-relaxed">{dish.desc}</p>
        </div>

        {/* Bottom accent line — expands on hover */}
        <div
          className="h-0.5 w-0 group-hover:w-full transition-all duration-500"
          style={{ background: `linear-gradient(90deg, ${dish.accent}, transparent)` }}
        />
      </div>
    </motion.div>
  );
}
