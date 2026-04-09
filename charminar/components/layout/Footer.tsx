import Link from "next/link";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Visit Us" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-gold-500/15">
      {/* Top CTA strip */}
      <div className="bg-gradient-to-r from-charcoal-800 via-burgundy-800 to-charcoal-800 py-10 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p
            className="text-gold-300 text-3xl md:text-4xl font-semibold mb-2 italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Ready to experience Hyderabad in San Diego?
          </p>
          <p className="text-cream-400/60 text-sm mb-6 tracking-wide">
            Order online or call us — dine in, carry out, or let us cater your next celebration.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.charminarsd.com/order-online"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-xs px-7 py-3"
            >
              <span>Order Online</span>
            </a>
            <Link href="/catering" className="btn-ghost-gold text-xs px-7 py-3">
              Catering Inquiry
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <p
            className="text-gold-300 text-xl font-bold tracking-widest uppercase mb-1"
            style={{ fontFamily: "var(--font-playfair)", letterSpacing: "0.15em" }}
          >
            Charminar
          </p>
          <p className="text-cream-400/50 text-[9px] tracking-[0.35em] uppercase mb-4">
            Indian Restaurant &amp; Catering
          </p>
          <p className="text-cream-400/60 text-sm leading-relaxed max-w-xs">
            Authentic Hyderabadi cuisine crafted with heat, hospitality, and the kind
            of flavor that lingers long after the meal.
          </p>
          {/* Social */}
          <div className="flex gap-4 mt-6">
            <a
              href="https://www.instagram.com/charminarsd"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-cream-400/40 hover:text-gold-400 transition-colors"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://www.facebook.com/charminarsd"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-cream-400/40 hover:text-gold-400 transition-colors"
            >
              <FacebookIcon size={18} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-cream-200 text-xs tracking-[0.2em] uppercase font-semibold mb-5">
            Navigate
          </h4>
          <ul className="space-y-3">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-cream-400/60 text-sm hover:text-gold-400 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-cream-200 text-xs tracking-[0.2em] uppercase font-semibold mb-5">
            Contact
          </h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm text-cream-400/60">
              <MapPin size={15} className="text-gold-500 mt-0.5 shrink-0" />
              <span>
                7094 Miramar Rd, Suite 120<br />
                San Diego, CA 92121
              </span>
            </li>
            <li>
              <a
                href="tel:+16194651000"
                className="flex gap-3 text-sm text-cream-400/60 hover:text-gold-400 transition-colors"
              >
                <Phone size={15} className="text-gold-500 mt-0.5 shrink-0" />
                <span>(619) 465-1000</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:info@charminarsd.com"
                className="flex gap-3 text-sm text-cream-400/60 hover:text-gold-400 transition-colors"
              >
                <Mail size={15} className="text-gold-500 mt-0.5 shrink-0" />
                <span>info@charminarsd.com</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-cream-200 text-xs tracking-[0.2em] uppercase font-semibold mb-5">
            Hours
          </h4>
          <ul className="space-y-2.5">
            {[
              { day: "Mon – Thu", time: "11:30 AM – 10:00 PM" },
              { day: "Friday", time: "11:30 AM – 10:30 PM" },
              { day: "Saturday", time: "11:00 AM – 10:30 PM" },
              { day: "Sunday", time: "11:00 AM – 10:00 PM" },
            ].map(({ day, time }) => (
              <li key={day} className="flex gap-3 text-sm">
                <Clock size={13} className="text-gold-500 mt-0.5 shrink-0" />
                <span>
                  <span className="text-cream-300/80">{day}</span>
                  <br />
                  <span className="text-cream-400/50 text-xs">{time}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="text-cream-400/40 text-[10px] mt-4 leading-relaxed">
            18% gratuity added for parties of 6 or more.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold-500/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-cream-400/30 text-xs">
          <span>© {new Date().getFullYear()} Charminar Indian Restaurant &amp; Catering. All rights reserved.</span>
          <span className="hidden sm:block">San Diego, California</span>
        </div>
      </div>
    </footer>
  );
}
