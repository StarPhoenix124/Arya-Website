"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Gallery items — swap gradients with real image paths when available
// Format: { id, category, title, color (for placeholder), aspectRatio }
const items = [
  { id: 1, category: "food", title: "Chicken Biryani", gradient: "from-amber-900 to-orange-950", tall: true },
  { id: 2, category: "food", title: "Tandoori Platter", gradient: "from-red-900 to-rose-950", tall: false },
  { id: 3, category: "food", title: "Paneer Butter Masala", gradient: "from-orange-800 to-amber-950", tall: false },
  { id: 4, category: "atmosphere", title: "Restaurant Interior", gradient: "from-zinc-800 to-neutral-950", tall: true },
  { id: 5, category: "food", title: "Chicken Lollipop", gradient: "from-red-800 to-rose-900", tall: false },
  { id: 6, category: "food", title: "Malai Kebab", gradient: "from-yellow-900 to-amber-950", tall: false },
  { id: 7, category: "atmosphere", title: "Spice Display", gradient: "from-amber-800 to-orange-900", tall: false },
  { id: 8, category: "food", title: "Dal Tadka", gradient: "from-yellow-800 to-amber-900", tall: true },
  { id: 9, category: "food", title: "Garlic Naan Fresh", gradient: "from-stone-700 to-stone-900", tall: false },
  { id: 10, category: "catering", title: "Catering Setup", gradient: "from-slate-700 to-slate-900", tall: false },
  { id: 11, category: "food", title: "Mutton Biryani", gradient: "from-amber-950 to-orange-950", tall: false },
  { id: 12, category: "catering", title: "Wedding Banquet", gradient: "from-zinc-700 to-zinc-900", tall: true },
];

const categories = ["all", "food", "atmosphere", "catering"];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxItem, setLightboxItem] = useState<typeof items[0] | null>(null);

  const filtered =
    activeCategory === "all" ? items : items.filter((i) => i.category === activeCategory);

  return (
    <>
      {/* Category filter */}
      <div className="flex flex-wrap gap-3 mb-10 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-[11px] tracking-widest uppercase px-5 py-2.5 rounded-sm border transition-all font-semibold ${
              activeCategory === cat
                ? "bg-gold-500 border-gold-500 text-charcoal-900"
                : "bg-transparent border-gold-500/20 text-cream-400/60 hover:border-gold-500/40"
            }`}
          >
            {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid — masonry-style via CSS columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        <AnimatePresence>
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className={`break-inside-avoid mb-4 group cursor-pointer`}
              onClick={() => setLightboxItem(item)}
            >
              <div
                className={`relative overflow-hidden rounded-sm img-shine ${
                  item.tall ? "h-80" : "h-52"
                } bg-gradient-to-br ${item.gradient}`}
              >
                {/* Placeholder — real <Image> goes here when assets available */}
                {/* <Image src={`/images/gallery/${item.id}.jpg`} alt={item.title} fill className="object-cover" /> */}
                
                <div className="absolute inset-0 flex items-end">
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-400" />
                  {/* Caption */}
                  <div className="relative p-4 w-full bg-gradient-to-t from-black/70 to-transparent translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-350">
                    <p className="text-cream-100 text-sm font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>
                      {item.title}
                    </p>
                    <p className="text-cream-400/60 text-xs capitalize">{item.category}</p>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-6 h-6 border-t border-r border-gold-400/60" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-3xl w-full max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`w-full h-[60vh] rounded-sm bg-gradient-to-br ${lightboxItem.gradient}`}
              />
              <div className="mt-4 text-center">
                <p className="text-cream-100 text-xl font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>
                  {lightboxItem.title}
                </p>
                <p className="text-cream-400/50 text-sm capitalize mt-1">{lightboxItem.category}</p>
              </div>
              <button
                className="absolute top-3 right-3 text-cream-200/60 hover:text-cream-100 transition-colors"
                onClick={() => setLightboxItem(null)}
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Note */}
      <p className="text-center text-cream-400/30 text-xs mt-12">
        High-resolution food photography — final images to be replaced with professional assets.
      </p>
    </>
  );
}
