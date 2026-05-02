import Link from "next/link";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import FadeInView from "@/components/effects/FadeInView";

export default function LocationPreview() {
  return (
    <section className="py-24 md:py-32 bg-charcoal-850 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <FadeInView delay={0.05}>
              <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold mb-4">
                Visit Us
              </p>
            </FadeInView>
            <FadeInView delay={0.12}>
              <h2
                className="text-4xl md:text-5xl font-bold text-cream-100 mb-8 leading-tight"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Find Us in
                <em className="text-gradient-gold not-italic block">
                  San Diego.
                </em>
              </h2>
            </FadeInView>

            <div className="space-y-6 mb-10">
              <FadeInView delay={0.18}>
                <div className="flex gap-4">
                  <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-cream-200 font-semibold mb-0.5">Address</p>
                    <p className="text-cream-400/60 text-sm leading-relaxed">
                      7094 Miramar Rd, Suite 120<br />
                      San Diego, CA 92121
                    </p>
                  </div>
                </div>
              </FadeInView>

              <FadeInView delay={0.24}>
                <div className="flex gap-4">
                  <Phone size={18} className="text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-cream-200 font-semibold mb-0.5">Reservations & Takeout</p>
                    <a href="tel:+16194651000" className="text-cream-400/60 text-sm hover:text-gold-400 transition-colors">
                      (619) 465-1000
                    </a>
                  </div>
                </div>
              </FadeInView>

              <FadeInView delay={0.3}>
                <div className="flex gap-4">
                  <Clock size={18} className="text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-cream-200 font-semibold mb-2">Hours</p>
                    <div className="space-y-1 text-sm text-cream-400/60">
                      <div className="flex justify-between gap-8">
                        <span>Mon – Thu</span>
                        <span>11:30 AM – 10:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span>Friday</span>
                        <span>11:30 AM – 10:30 PM</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span>Sat – Sun</span>
                        <span>11:00 AM – 10:30 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInView>
            </div>

            <FadeInView delay={0.36}>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-ghost-gold inline-flex items-center gap-2">
                  Get Directions <ArrowRight size={14} />
                </Link>
                <a
                  href="https://www.charminarsd.com/order-online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <span>Order Online</span>
                </a>
              </div>
            </FadeInView>
          </div>

          {/* Map placeholder */}
          <FadeInView delay={0.2} from="right">
            <div
              className="relative h-80 lg:h-full min-h-[320px] rounded-sm overflow-hidden gold-border-glow"
              style={{ border: "1px solid rgba(201,162,39,0.2)" }}
            >
              {/* Google Maps embed — swap src with real embed URL from Google Maps */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.1234567890!2d-117.1500000!3d32.8900000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCharminar+Indian+Restaurant!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(80%) invert(5%) contrast(90%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Charminar Restaurant Location"
                className="absolute inset-0 w-full h-full"
              />
              {/* Overlay tint to match dark theme */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "rgba(10,10,11,0.3)",
                  mixBlendMode: "multiply",
                }}
              />
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
