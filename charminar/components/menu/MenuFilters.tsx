"use client";

import { DietaryTag, dietaryLegend } from "@/data/menu";

interface MenuFiltersProps {
  activeFilter: DietaryTag | "all" | "veg" | "non-veg";
  onFilter: (f: DietaryTag | "all" | "veg" | "non-veg") => void;
}

const quickFilters = [
  { id: "all", label: "All Dishes" },
  { id: "veg", label: "Vegetarian" },
  { id: "non-veg", label: "Non-Veg" },
  { id: "glutenFree", label: "Gluten Free" },
  { id: "spicy", label: "Spicy" },
  { id: "hot", label: "Very Hot" },
  { id: "vegan", label: "Vegan" },
  { id: "nuts", label: "Contains Nuts" },
] as const;

export default function MenuFilters({ activeFilter, onFilter }: MenuFiltersProps) {
  return (
    <div className="space-y-5">
      {/* Quick filters */}
      <div className="flex flex-wrap gap-2">
        {quickFilters.map(({ id, label }) => {
          const active = activeFilter === id;
          return (
            <button
              key={id}
              onClick={() => onFilter(id as typeof activeFilter)}
              className={`text-[11px] tracking-widest uppercase px-4 py-2 rounded-sm border transition-all duration-250 font-semibold ${
                active
                  ? "bg-gold-500 border-gold-500 text-charcoal-900"
                  : "bg-transparent border-gold-500/20 text-cream-400/60 hover:border-gold-500/50 hover:text-cream-300"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 pt-1">
        {dietaryLegend.map(({ icon, label, color }) => (
          <div key={label} className="flex items-center gap-1.5 text-xs text-cream-400/50">
            <span style={{ color }}>{icon}</span>
            <span>{label}</span>
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-xs text-cream-400/50">
          <span className="text-gold-400">👑</span>
          <span>House Signature</span>
        </div>
      </div>
    </div>
  );
}
