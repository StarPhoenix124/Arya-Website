"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Visit Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 48);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  // Close menu on route change
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal-900/95 backdrop-blur-md border-b border-gold-500/20 py-3"
            : "bg-transparent py-5"
        }`}
        style={{ fontFamily: "var(--font-dm-sans)" }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className="text-gold-300 text-2xl font-bold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-playfair)", letterSpacing: "0.15em" }}
            >
              Charminar
            </span>
            <span className="text-cream-400/60 text-[9px] tracking-[0.35em] uppercase mt-0.5">
              Indian Restaurant &amp; Catering
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`relative text-xs tracking-widest uppercase transition-colors duration-300 pb-0.5 ${
                  isActive(href)
                    ? "text-gold-400"
                    : "text-cream-300/70 hover:text-cream-100"
                }`}
              >
                {label}
                {isActive(href) && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-gold-500"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+16194651000"
              className="flex items-center gap-2 text-cream-400/70 hover:text-gold-400 transition-colors text-xs tracking-wide"
            >
              <Phone size={13} />
              <span>(619) 465-1000</span>
            </a>
            <a
              href="https://www.charminarsd.com/order-online"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-[10px] px-5 py-2.5"
            >
              <span>Order Online</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-cream-200 p-1"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-charcoal-900/98 backdrop-blur-lg flex flex-col pt-24 px-8"
          >
            <nav className="flex flex-col gap-6 mt-4">
              {links.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Link
                    href={href}
                    className={`text-2xl font-semibold tracking-wide transition-colors ${
                      isActive(href) ? "text-gold-400" : "text-cream-200/80"
                    }`}
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto pb-16 flex flex-col gap-4">
              <a
                href="tel:+16194651000"
                className="flex items-center gap-3 text-cream-400/70 text-sm"
              >
                <Phone size={15} />
                <span>(619) 465-1000</span>
              </a>
              <a
                href="https://www.charminarsd.com/order-online"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-center text-xs py-3"
              >
                <span>Order Online</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
