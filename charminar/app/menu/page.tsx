"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { DietaryTag } from "@/data/menu";
import { menuCategories } from "@/data/menu";
import MenuFilters from "@/components/menu/MenuFilters";
import MenuCategorySection from "@/components/menu/MenuCategorySection";
import FadeInView from "@/components/effects/FadeInView";

export default function MenuPage() {
  const [filter, setFilter] = useState<DietaryTag | "all" | "veg" | "non-veg">("all");
  const [activeCat, setActiveCat] = useState(menuCategories[0].id);
  const navRef = useRef<HTMLDivElement>(null);

  // Highlight active category on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCat(entry.target.id);
          }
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
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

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
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-transparent to-charcoal-850" />
      </section>

      {/* ── Sticky category nav ── */}
      <div
        ref={navRef}
        className="sticky top-16 z-30 bg-charcoal-850/95 backdrop-blur-md border-b border-gold-500/15"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex overflow-x-auto gap-0 hide-scrollbar py-0.5">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`relative whitespace-nowrap px-5 py-4 text-[11px] tracking-widest uppercase transition-colors duration-250 font-semibold flex-shrink-0 ${
                  activeCat === cat.id
                    ? "text-gold-400"
                    : "text-cream-400/50 hover:text-cream-300"
                }`}
              >
                {cat.name}
                {activeCat === cat.id && (
                  <motion.div
                    layoutId="menu-nav-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="bg-charcoal-850 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12">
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
        </div>
      </div>
    </>
  );
}
