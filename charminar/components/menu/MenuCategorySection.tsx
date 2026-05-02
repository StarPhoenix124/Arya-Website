"use client";

import { motion } from "framer-motion";
import type { MenuCategory, MenuItem, DietaryTag } from "@/data/menu";
import MenuItemCard from "./MenuItemCard";
import FadeInView from "@/components/effects/FadeInView";

interface MenuCategorySectionProps {
  category: MenuCategory;
  filter: DietaryTag | "all" | "veg" | "non-veg";
}

function matchesFilter(
  item: MenuItem,
  filter: DietaryTag | "all" | "veg" | "non-veg",
  categoryType: MenuCategory["type"]
): boolean {
  if (filter === "all") return true;
  if (filter === "veg") {
    return categoryType === "veg" || categoryType === "bread" || categoryType === "sides" ||
      categoryType === "dessert" ||
      (categoryType === "biryani" && item.tags.includes("vegetarian")) ||
      (categoryType === "biryani" && item.name.toLowerCase().includes("vegetable")) ||
      (categoryType === "feast" && item.tags.includes("vegetarian"));
  }
  if (filter === "non-veg") {
    return categoryType === "non-veg" ||
      (categoryType === "mixed" && !item.name.toLowerCase().includes("paneer") && !item.name.toLowerCase().includes("zafrani")) ||
      (categoryType === "feast" && !item.tags.includes("vegetarian"));
  }
  return item.tags.includes(filter as DietaryTag);
}

const categoryTypeLabels: Record<MenuCategory["type"], string> = {
  veg: "Vegetarian",
  "non-veg": "Non-Vegetarian",
  bread: "Breads",
  biryani: "Biryani",
  sides: "Sides",
  mixed: "Chef's Selection",
  feast: "Family Style",
  dessert: "Sweet & Sips",
};

export default function MenuCategorySection({ category, filter }: MenuCategorySectionProps) {
  const items = category.items.filter((item) =>
    matchesFilter(item, filter, category.type)
  );

  if (items.length === 0) return null;

  return (
    <section id={category.id} className="scroll-mt-32">
      {/* Category header */}
      <FadeInView from="bottom">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <span
              className="text-[9px] tracking-[0.35em] uppercase font-semibold px-2.5 py-1 rounded-sm"
              style={{
                background:
                  category.type === "veg"
                    ? "rgba(76,175,80,0.1)"
                    : category.type === "non-veg"
                    ? "rgba(198,40,40,0.1)"
                    : category.type === "biryani"
                    ? "rgba(201,162,39,0.1)"
                    : category.type === "feast"
                    ? "rgba(201,162,39,0.12)"
                    : category.type === "dessert"
                    ? "rgba(232,143,89,0.1)"
                    : "rgba(201,162,39,0.08)",
                border:
                  category.type === "veg"
                    ? "1px solid rgba(76,175,80,0.3)"
                    : category.type === "non-veg"
                    ? "1px solid rgba(198,40,40,0.25)"
                    : category.type === "dessert"
                    ? "1px solid rgba(232,143,89,0.25)"
                    : "1px solid rgba(201,162,39,0.25)",
                color:
                  category.type === "veg"
                    ? "#66BB6A"
                    : category.type === "non-veg"
                    ? "#EF5350"
                    : category.type === "dessert"
                    ? "#E8A059"
                    : "#E8C97A",
              }}
            >
              {categoryTypeLabels[category.type]}
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-gold-500/20 to-transparent" />
          </div>

          <h2
            className="text-3xl md:text-4xl font-bold text-cream-100"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {category.name}
          </h2>
        </div>
      </FadeInView>

      {/* Items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.04, duration: 0.5 }}
          >
            <MenuItemCard item={item} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
