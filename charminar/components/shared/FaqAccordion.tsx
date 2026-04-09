"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className="menu-card overflow-hidden transition-colors duration-300"
            style={{
              borderColor: isOpen ? "rgba(201,162,39,0.35)" : undefined,
            }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full text-left flex items-center justify-between gap-4 p-6"
              aria-expanded={isOpen}
            >
              <span
                className="text-cream-200 font-semibold text-sm md:text-base leading-snug"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {item.q}
              </span>
              <span className="shrink-0 text-gold-500">
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-6 pb-6 border-t border-gold-500/10">
                    <p className="text-cream-400/60 text-sm leading-relaxed pt-4">
                      {item.a}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
