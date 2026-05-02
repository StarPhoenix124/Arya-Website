"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import type { DietaryTag } from "@/data/menu";
import { menuCategories, type MenuItem } from "@/data/menu";
import MenuFilters from "@/components/menu/MenuFilters";
import MenuCategorySection from "@/components/menu/MenuCategorySection";
import MenuItemCard from "@/components/menu/MenuItemCard";
import FadeInView from "@/components/effects/FadeInView";

export default function MenuPage() {
  const [filter, setFilter] = useState<DietaryTag | "all" | "veg" | "non-veg">("all");
  const [activeCat, setActiveCat] = useState(menuCategories[0].id);
  const [search, setSearch] = useState("");
  const navRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveCat(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    menuCategories.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToCategory = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  // Search results (searches across all categories)
  const searchResults = useMemo(() => {
    if (search.length < 2) return [];
    const q = search.toLowerCase();
    const results: MenuItem[] = [];
    for (const cat of menuCategories) {
      for (const item of cat.items) {
        if (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        ) {
          results.push(item);
        }
      }
    }
    return results;
  }, [search]);

  const isSearching = search.length >= 2;

  return (
    <>
      {/* ── Page hero ── */}
      <section
        className="relative pt-32 pb-16 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #12060A 0%, #0D0D0F 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 0%, rgba(201,162,39,0.3) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <FadeInView delay={0.05}>
            <p className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold mb-4">
              Charminar · San Diego
            </p>
          </FadeInView>
          <FadeInView delay={0.12}>
            <h1
              className="text-5xl md:text-7xl font-bold text-cream-100 mb-4 leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Our <em className="text-gradient-gold not-italic">Menu</em>
            </h1>
          </FadeInView>
          <FadeInView delay={0.2}>
            <p
              className="text-cream-400/60 text-xl max-w-xl mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Every dish is a conversation between tradition and fire —
              crafted with ingredients chosen for depth, not convenience.
            </p>
          </FadeInView>
          <FadeInView delay={0.28}>
            <div className="mt-6 inline-flex flex-wrap justify-center gap-4">
              {[
                { icon: "🌱", label: "Vegan" },
                { icon: "🌶️", label: "Spicy" },
                { icon: "🔥", label: "Hot" },
                { icon: "🥜", label: "Nuts" },
                { icon: "GF", label: "Gluten Free" },
                { icon: "👑", label: "Signature" },
                { icon: "✨", label: "Newly Added" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-xs text-cream-400/45"
                >
                  <span className="text-sm leading-none">{icon}</span>
                  <span className="tracking-wide">{label}</span>
                </div>
              ))}
            </div>
          </FadeInView>
          <FadeInView delay={0.35}>
            <p className="text-cream-400/30 text-xs tracking-wide mt-5 max-w-md mx-auto">
              18% gratuity added for parties of 6 or more.
              Allergen info: dishes may contain dairy, egg, wheat, soybean, nuts, fish, or shellfish.
            </p>
          </FadeInView>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-transparent to-charcoal-850" />
      </section>

      {/* ── Sticky category nav ── */}
      <div
        ref={navRef}
        className="sticky top-16 z-30 bg-charcoal-850/95 backdrop-blur-md border-b border-gold-500/15"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-3">
          <div className="flex overflow-x-auto gap-0 hide-scrollbar py-0.5 flex-1 min-w-0">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSearch("");
                  scrollToCategory(cat.id);
                }}
                className={`relative whitespace-nowrap px-5 py-4 text-[11px] tracking-widest uppercase transition-colors duration-250 font-semibold flex-shrink-0 ${
                  activeCat === cat.id && !isSearching
                    ? "text-gold-400"
                    : "text-cream-400/50 hover:text-cream-300"
                }`}
              >
                {cat.name}
                {activeCat === cat.id && !isSearching && (
                  <motion.div
                    layoutId="menu-nav-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
          {/* Search toggle */}
          <div className="relative shrink-0">
            <div className="flex items-center gap-2 border border-gold-500/20 bg-charcoal-800/60 rounded-sm pl-3 pr-2 py-2 focus-within:border-gold-500/50 transition-colors">
              <Search size={14} className="text-cream-400/40 shrink-0" />
              <input
                ref={searchRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="bg-transparent text-cream-200 text-xs placeholder:text-cream-400/30 outline-none w-28 md:w-40"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="text-cream-400/40 hover:text-cream-300 transition-colors"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="bg-charcoal-850 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Search results */}
          <AnimatePresence mode="wait">
            {isSearching ? (
              <motion.div
                key="search-results"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-cream-400/60 text-sm">
                    <span className="text-gold-400 font-semibold">{searchResults.length}</span>{" "}
                    {searchResults.length === 1 ? "dish" : "dishes"} found for &ldquo;
                    <span className="text-cream-200">{search}</span>&rdquo;
                  </p>
                  <button
                    onClick={() => setSearch("")}
                    className="text-gold-500/70 hover:text-gold-400 text-xs tracking-widest uppercase font-semibold transition-colors"
                  >
                    Clear Search
                  </button>
                </div>

                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.map((item, i) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03, duration: 0.35 }}
                      >
                        <MenuItemCard item={item} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <p
                      className="text-cream-400/40 text-xl mb-2"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      No dishes match your search.
                    </p>
                    <p className="text-cream-400/30 text-sm">
                      Try a different term, or browse by category above.
                    </p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="full-menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Filters */}
                <FadeInView delay={0.05}>
                  <div className="mb-12 p-6 border border-gold-500/15 bg-charcoal-800/50 rounded-sm">
                    <p className="text-cream-400/50 text-xs tracking-wider uppercase mb-4">
                      Filter Menu
                    </p>
                    <MenuFilters activeFilter={filter} onFilter={setFilter} />
                  </div>
                </FadeInView>

                {/* Order online CTA */}
                <FadeInView delay={0.1}>
                  <div className="mb-12 flex flex-wrap items-center justify-between gap-4 p-5 border border-gold-500/20 bg-gradient-to-r from-burgundy-800/30 to-transparent rounded-sm">
                    <div>
                      <p className="text-cream-200 font-semibold text-sm mb-0.5">Ready to order?</p>
                      <p className="text-cream-400/55 text-xs">
                        Order online for pickup or delivery, or call us at (619) 465-1000
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <a
                        href="https://www.charminarsd.com/order-online"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold text-[10px] py-2.5 px-5"
                      >
                        <span>Order Online</span>
                      </a>
                      <a href="tel:+16194651000" className="btn-ghost-gold text-[10px] py-2.5 px-5">
                        Call Us
                      </a>
                    </div>
                  </div>
                </FadeInView>

                {/* Categories */}
                <div className="space-y-20">
                  {menuCategories.map((category) => (
                    <MenuCategorySection
                      key={category.id}
                      category={category}
                      filter={filter}
                    />
                  ))}
                </div>

                {/* Bottom note */}
                <div className="mt-20 pt-10 border-t border-gold-500/10 text-center">
                  <p className="text-cream-400/40 text-xs leading-relaxed max-w-lg mx-auto">
                    Menu items and prices are subject to change. Please inform your server of any
                    dietary restrictions or allergies. Items may contain or be prepared near common
                    allergens including dairy, egg, wheat, soybean, nuts, fish, and shellfish.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
