"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// SVG placeholder illustrations for each item
function PlateIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="68" rx="48" ry="14" fill="rgba(201,162,39,0.08)" stroke="rgba(201,162,39,0.2)" strokeWidth="0.5" />
      <ellipse cx="60" cy="58" rx="42" ry="38" fill="rgba(201,162,39,0.04)" stroke="rgba(201,162,39,0.15)" strokeWidth="0.5" />
      <ellipse cx="60" cy="56" rx="32" ry="28" fill="rgba(201,162,39,0.06)" stroke="rgba(201,162,39,0.12)" strokeWidth="0.5" />
      <path d="M42 48c4-8 12-14 18-14s14 6 18 14" stroke="rgba(201,162,39,0.2)" strokeWidth="0.5" fill="none" />
      <circle cx="52" cy="50" r="3" fill="rgba(232,143,89,0.15)" />
      <circle cx="68" cy="48" r="2.5" fill="rgba(232,143,89,0.12)" />
      <circle cx="58" cy="42" r="2" fill="rgba(201,162,39,0.15)" />
    </svg>
  );
}

function SteamIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 70c0-10 8-12 4-22s8-14 6-24" stroke="rgba(201,162,39,0.15)" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 72c0-8 6-14 2-24s6-12 4-20" stroke="rgba(201,162,39,0.1)" strokeWidth="1" strokeLinecap="round" />
      <path d="M40 70c0-10-6-10-2-22s-6-14-4-22" stroke="rgba(201,162,39,0.12)" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

// Gallery items — swap gradients with real image paths when available
const items = [
  { id: 1, category: "food", title: "Chicken Biryani", subtitle: "Hyderabadi dum style, saffron-crowned", gradient: "from-amber-900 to-orange-950", tall: true, emoji: "🍚" },
  { id: 2, category: "food", title: "Tandoori Platter", subtitle: "Clay oven, smoky char, five kebabs", gradient: "from-red-900 to-rose-950", tall: false, emoji: "🍗" },
  { id: 3, category: "food", title: "Paneer Butter Masala", subtitle: "Creamy tomato, golden paneer cubes", gradient: "from-orange-800 to-amber-950", tall: false, emoji: "🧈" },
  { id: 4, category: "atmosphere", title: "Restaurant Interior", subtitle: "Warm ambiance, intimate seating", gradient: "from-zinc-800 to-neutral-950", tall: true, emoji: "✨" },
  { id: 5, category: "food", title: "Chicken Lollipop", subtitle: "Crispy frenched wings, spiced glaze", gradient: "from-red-800 to-rose-900", tall: false, emoji: "🍖" },
  { id: 6, category: "food", title: "Malai Kebab", subtitle: "Cashew-cream marinated, charred edges", gradient: "from-yellow-900 to-amber-950", tall: false, emoji: "🥙" },
  { id: 7, category: "atmosphere", title: "Spice Display", subtitle: "Whole spices, hand-ground daily", gradient: "from-amber-800 to-orange-900", tall: false, emoji: "🌶️" },
  { id: 8, category: "food", title: "Dal Tadka", subtitle: "Yellow lentils, garlic-cumin temper", gradient: "from-yellow-800 to-amber-900", tall: true, emoji: "🫘" },
  { id: 9, category: "food", title: "Garlic Naan", subtitle: "Tandoor-fresh, blistered, buttered", gradient: "from-stone-700 to-stone-900", tall: false, emoji: "🫓" },
  { id: 10, category: "catering", title: "Catering Setup", subtitle: "Full service, chafing dishes, elegant", gradient: "from-slate-700 to-slate-900", tall: false, emoji: "🍽️" },
  { id: 11, category: "food", title: "Mutton Biryani", subtitle: "Aged basmati, fall-off-bone tender", gradient: "from-amber-950 to-orange-950", tall: false, emoji: "🍖" },
  { id: 12, category: "catering", title: "Wedding Banquet", subtitle: "250+ guest celebrations", gradient: "from-zinc-700 to-zinc-900", tall: true, emoji: "💍" },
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
                {/* SVG food illustration placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <PlateIllustration className="w-28 h-28 opacity-60" />
                    <SteamIllustration className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-20 opacity-40 animate-[steam-rise_4s_ease-in-out_infinite]" />
                  </div>
                </div>
                {/* Centered emoji hint */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-4xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 group-hover:scale-110 transform">
                    {item.emoji}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-end">
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-400" />
                  {/* Caption — always visible on mobile, hover-reveal on desktop */}
                  <div className="relative p-4 w-full bg-gradient-to-t from-black/70 via-black/30 to-transparent md:translate-y-2 md:group-hover:translate-y-0 md:opacity-0 md:group-hover:opacity-100 transition-all duration-350">
                    <p className="text-cream-100 text-sm font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>
                      {item.title}
                    </p>
                    <p className="text-cream-400/50 text-xs mt-0.5">{item.subtitle}</p>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-6 h-6 border-t border-r border-gold-400/60" />
                </div>
                <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  <div className="w-6 h-6 border-b border-l border-gold-400/40" />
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
                className={`w-full h-[60vh] rounded-sm bg-gradient-to-br ${lightboxItem.gradient} relative overflow-hidden`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <PlateIllustration className="w-48 h-48 opacity-50" />
                    <SteamIllustration className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-32 opacity-30 animate-[steam-rise_4s_ease-in-out_infinite]" />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-7xl opacity-15">{lightboxItem.emoji}</span>
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="text-cream-100 text-xl font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>
                  {lightboxItem.title}
                </p>
                <p className="text-cream-400/50 text-sm mt-1">{lightboxItem.subtitle}</p>
                <p className="text-cream-400/30 text-xs capitalize mt-1">{lightboxItem.category}</p>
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
        Follow us on social media for more mouthwatering moments. Professional food photography coming soon.
      </p>
    </>
  );
}
