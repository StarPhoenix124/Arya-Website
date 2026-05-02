"use client";

import { motion } from "framer-motion";
import { Crown, Flame, Leaf, Nut } from "lucide-react";
import type { MenuItem, DietaryTag } from "@/data/menu";

interface MenuItemCardProps {
  item: MenuItem;
}

const tagIcons: Partial<Record<DietaryTag, React.ReactNode>> = {
  vegan: <Leaf size={11} className="text-emerald-500" />,
  spicy: <Flame size={11} className="text-orange-500" />,
  hot: <Flame size={11} className="text-red-500" />,
  nuts: <Nut size={11} className="text-amber-700" />,
};

const tagColors: Record<DietaryTag, string> = {
  vegan: "rgba(76,175,80,0.15)",
  vegetarian: "rgba(76,175,80,0.1)",
  glutenFree: "rgba(201,162,39,0.12)",
  nuts: "rgba(141,110,99,0.15)",
  spicy: "rgba(232,115,42,0.15)",
  hot: "rgba(198,40,40,0.15)",
  signature: "rgba(201,162,39,0.15)",
};

const tagBorders: Record<DietaryTag, string> = {
  vegan: "rgba(76,175,80,0.4)",
  vegetarian: "rgba(76,175,80,0.3)",
  glutenFree: "rgba(201,162,39,0.4)",
  nuts: "rgba(141,110,99,0.4)",
  spicy: "rgba(232,115,42,0.4)",
  hot: "rgba(198,40,40,0.4)",
  signature: "rgba(201,162,39,0.5)",
};

const tagText: Record<DietaryTag, string> = {
  vegan: "#66BB6A",
  vegetarian: "#66BB6A",
  glutenFree: "#E8C97A",
  nuts: "#A1887F",
  spicy: "#E8732A",
  hot: "#EF5350",
  signature: "#E8C97A",
};

const tagLabel: Record<DietaryTag, string> = {
  vegan: "V",
  vegetarian: "Veg",
  glutenFree: "GF",
  nuts: "N",
  spicy: "🌶",
  hot: "🔥",
  signature: "👑",
};

export default function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <motion.div
      className="menu-card p-5 md:p-6 relative group"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h3
              className="text-cream-200 font-semibold text-base group-hover:text-gold-300 transition-colors leading-snug"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {item.name}
            </h3>

            {/* Badges */}
            {item.featured && (
              <span className="badge-crown">
                <Crown size={8} />
                Signature
              </span>
            )}
            {item.newlyAdded && (
              <span
                className="text-[9px] tracking-wider px-2 py-0.5 rounded-sm font-semibold uppercase"
                style={{
                  background: "rgba(245,166,35,0.12)",
                  border: "1px solid rgba(245,166,35,0.35)",
                  color: "#F5A623",
                }}
              >
                New
              </span>
            )}
          </div>

          <p className="text-cream-400/55 text-sm leading-relaxed line-clamp-2 mb-3">
            {item.description}
          </p>

          {/* Dietary tags */}
          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-[10px] tracking-wide px-2 py-0.5 rounded-sm font-medium"
                  style={{
                    background: tagColors[tag],
                    border: `1px solid ${tagBorders[tag]}`,
                    color: tagText[tag],
                  }}
                >
                  {tagIcons[tag]}
                  <span>{tagLabel[tag]}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Price */}
        <div className="shrink-0 text-right">
          <span
            className="text-gold-400 font-bold text-lg"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            ${item.price.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Hover glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/0 to-transparent group-hover:via-gold-500/40 transition-all duration-500" />
    </motion.div>
  );
}
