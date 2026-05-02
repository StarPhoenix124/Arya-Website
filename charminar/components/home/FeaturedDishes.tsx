"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Crown, Flame } from "lucide-react";
import { featuredDishes } from "@/data/menu";
import FadeInView from "@/components/effects/FadeInView";
import SectionHeader from "@/components/shared/SectionHeader";
import SteamEffect from "@/components/effects/SteamEffect";

const spiceColors: Record<string, string> = {
  hot: "#C62828",
  spicy: "#E8732A",
  vegan: "#4CAF50",
  glutenFree: "#C9A227",
  nuts: "#8D6E63",
  vegetarian: "#66BB6A",
  signature: "#C9A227",
};

// Placeholder food colors and icons per dish slot
const dishSlots = [
  { gradient: "from-orange-900/40 to-charcoal-800", emoji: "🍚", label: "Biryani" },
  { gradient: "from-amber-900/40 to-charcoal-800", emoji: "🍗", label: "Kebab" },
  { gradient: "from-emerald-900/30 to-charcoal-800", emoji: "🫛", label: "Paneer" },
  { gradient: "from-red-900/40 to-charcoal-800", emoji: "🍗", label: "Tandoor" },
  { gradient: "from-orange-900/35 to-charcoal-800", emoji: "🌶️", label: "Masala" },
  { gradient: "from-amber-900/50 to-charcoal-800", emoji: "🍖", label: "Biryani" },
];

function FoodSVGPlate({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className="w-20 h-20 opacity-30" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="62" rx="36" ry="10" fill={accent} opacity="0.08" />
      <ellipse cx="50" cy="52" rx="30" ry="26" fill={accent} opacity="0.05" stroke={accent} strokeWidth="0.5" strokeOpacity="0.2" />
      <ellipse cx="50" cy="50" rx="22" ry="19" fill={accent} opacity="0.07" stroke={accent} strokeWidth="0.5" strokeOpacity="0.15" />
      <path d="M35 42c3-6 8-10 15-10s12 4 15 10" stroke={accent} strokeWidth="0.5" strokeOpacity="0.2" fill="none" />
      <circle cx="44" cy="44" r="2.5" fill={accent} opacity="0.15" />
      <circle cx="56" cy="42" r="2" fill={accent} opacity="0.12" />
      <circle cx="50" cy="38" r="1.5" fill={accent} opacity="0.1" />
    </svg>
  );
}

export default function FeaturedDishes() {
  return (
    <section className="py-24 md:py-32 bg-charcoal-850 relative overflow-hidden">
      {/* Subtle top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      {/* Background warmth */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none opacity-40"
        style={{
          background: "radial-gradient(ellipse, rgba(201,162,39,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Signature Plates"
          title="Dishes That Define Us"
          titleItalic=""
          subtitle="From slow-cooked biryanis to fiery tandoor kebabs — each plate carries the soul of Hyderabadi craftsmanship."
        />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {featuredDishes.map((dish, i) => (
            <FadeInView key={dish.id} delay={i * 0.08} from="bottom">
              <motion.div
                className={`menu-card rounded-sm overflow-hidden group relative`}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Image area */}
                <div
                  className={`relative h-52 bg-gradient-to-br ${dishSlots[i % dishSlots.length].gradient} overflow-hidden`}
                >
                  {/* Centred plate SVG + emoji */}
                  <div className="absolute inset-0 flex items-center justify-center flex-col gap-1">
                    <FoodSVGPlate accent={spiceColors[dish.tags[0]] ?? "#C9A227"} />
                    <span className="text-4xl opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                      {dishSlots[i % dishSlots.length].emoji}
                    </span>
                  </div>

                  {/* Steam on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <SteamEffect count={3} className="absolute bottom-0 left-0 right-0 h-20" />
                  </div>

                  {/* Tags */}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {dish.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] tracking-wider px-2 py-0.5 rounded-sm font-semibold uppercase"
                        style={{
                          background: `${spiceColors[tag]}22`,
                          border: `1px solid ${spiceColors[tag]}55`,
                          color: spiceColors[tag],
                        }}
                      >
                        {tag === "glutenFree" ? "GF" : tag}
                      </span>
                    ))}
                  </div>

                  {/* Featured badge */}
                  {dish.featured && (
                    <div className="absolute top-3 right-3 badge-crown">
                      <Crown size={9} />
                      <span>Signature</span>
                    </div>
                  )}

                  {/* Warm bottom glow */}
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-charcoal-800/80 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3
                      className="text-cream-200 text-lg font-semibold group-hover:text-gold-300 transition-colors leading-tight"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {dish.name}
                    </h3>
                    <span className="text-gold-400 font-bold text-base shrink-0">
                      ${dish.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-cream-400/55 text-sm leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>

                  {/* Heat indicator */}
                  {dish.tags.includes("hot") && (
                    <div className="flex items-center gap-1 mt-3 text-ember-500">
                      <Flame size={12} />
                      <Flame size={12} />
                      <Flame size={12} />
                      <span className="text-[10px] text-ember-500/70 ml-1">Very Hot</span>
                    </div>
                  )}
                  {dish.tags.includes("spicy") && !dish.tags.includes("hot") && (
                    <div className="flex items-center gap-1 mt-3 text-ember-400">
                      <Flame size={12} />
                      <Flame size={12} />
                      <span className="text-[10px] text-ember-400/70 ml-1">Spicy</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </FadeInView>
          ))}
        </div>

        {/* CTA */}
        <FadeInView delay={0.4} className="text-center mt-14">
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 text-gold-400 hover:text-gold-300 transition-colors group text-sm tracking-widest uppercase font-semibold"
          >
            <span>View Complete Menu</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </FadeInView>
      </div>
    </section>
  );
}
