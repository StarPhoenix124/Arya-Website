import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import FadeInView from "@/components/effects/FadeInView";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Find Charminar Indian Restaurant in San Diego — address, hours, phone, and directions.",
};

const faq = [
  {
    q: "Do you take reservations?",
    a: "We welcome walk-ins and call-ahead reservations. For large groups (6+), we highly recommend calling ahead to ensure seating.",
  },
  {
    q: "Is parking available?",
    a: "Yes — there is a parking lot adjacent to our Miramar Road location with ample space.",
  },
  {
    q: "Do you offer delivery?",
    a: "Yes, through our online ordering platform. You can order via our website or through third-party delivery apps.",
  },
  {
    q: "Can you accommodate dietary restrictions?",
    a: "Absolutely. We offer vegetarian, vegan, and gluten-friendly options. Please inform your server of any allergies.",
  },
  {
    q: "Do you have a kids menu?",
    a: "While we don't have a dedicated kids menu, many of our milder dishes are popular with younger guests.",
  },
  {
    q: "What is your catering minimum?",
    a: "Catering minimums vary by event size and menu selection. Contact our catering team for a custom quote.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #12060A 0%, #0D0D0F 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(201,162,39,0.3) 0%, transparent 60%)" }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <FadeInView delay={0.05}>
            <p className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold mb-4">
              Come Visit
            </p>
          </FadeInView>
          <FadeInView delay={0.12}>
            <h1
              className="text-5xl md:text-7xl font-bold text-cream-100 leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Find Us in
              <em className="text-gradient-gold not-italic block">San Diego.</em>
            </h1>
          </FadeInView>
          <FadeInView delay={0.2}>
            <p
              className="text-cream-400/60 text-xl max-w-xl mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              A warm table, bold flavors, and genuine hospitality 
              — always waiting for you on Miramar Road.
            </p>
          </FadeInView>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-b from-transparent to-charcoal-850" />
      </section>

      {/* Contact Details + Map */}
      <section className="py-20 bg-charcoal-850">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Details */}
            <div className="space-y-10">
              <FadeInView delay={0.05}>
                <div>
                  <h2
                    className="text-2xl font-bold text-cream-100 mb-6"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Location & Contact
                  </h2>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 flex items-center justify-center border border-gold-500/25 shrink-0">
                        <MapPin size={16} className="text-gold-500" />
                      </div>
                      <div>
                        <p className="text-cream-200 font-semibold text-sm mb-1">Address</p>
                        <p className="text-cream-400/60 text-sm leading-relaxed">
                          7094 Miramar Rd, Suite 120<br />
                          San Diego, CA 92121
                        </p>
                        <a
                          href="https://maps.google.com/?q=Charminar+Indian+Restaurant+San+Diego"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-gold-400 text-xs mt-2 hover:text-gold-300 transition-colors"
                        >
                          Get Directions <ArrowRight size={11} />
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 flex items-center justify-center border border-gold-500/25 shrink-0">
                        <Phone size={16} className="text-gold-500" />
                      </div>
                      <div>
                        <p className="text-cream-200 font-semibold text-sm mb-1">Phone</p>
                        <a href="tel:+16194651000" className="text-cream-400/60 text-sm hover:text-gold-400 transition-colors block">
                          (619) 465-1000 — Dine-in & Takeout
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 flex items-center justify-center border border-gold-500/25 shrink-0">
                        <Mail size={16} className="text-gold-500" />
                      </div>
                      <div>
                        <p className="text-cream-200 font-semibold text-sm mb-1">Email</p>
                        <a href="mailto:info@charminarsd.com" className="text-cream-400/60 text-sm hover:text-gold-400 transition-colors">
                          info@charminarsd.com
                        </a>
                        <br />
                        <a href="mailto:catering@charminarsd.com" className="text-cream-400/60 text-sm hover:text-gold-400 transition-colors">
                          catering@charminarsd.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInView>

              {/* Hours */}
              <FadeInView delay={0.15}>
                <div>
                  <h2
                    className="text-2xl font-bold text-cream-100 mb-5"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Hours
                  </h2>
                  <div className="space-y-3">
                    {[
                      { day: "Monday – Thursday", time: "11:30 AM – 10:00 PM" },
                      { day: "Friday", time: "11:30 AM – 10:30 PM" },
                      { day: "Saturday", time: "11:00 AM – 10:30 PM" },
                      { day: "Sunday", time: "11:00 AM – 10:00 PM" },
                    ].map(({ day, time }) => (
                      <div key={day} className="flex items-center justify-between py-2.5 border-b border-gold-500/10">
                        <span className="text-cream-300/70 text-sm">{day}</span>
                        <span className="text-gold-400 text-sm font-medium">{time}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-cream-400/40 text-xs mt-4">
                    Hours may vary on holidays. Call ahead to confirm.
                  </p>
                </div>
              </FadeInView>

              {/* CTAs */}
              <FadeInView delay={0.25}>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://www.charminarsd.com/order-online"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold text-[10px]"
                  >
                    <span>Order Online</span>
                  </a>
                  <Link href="/catering" className="btn-ghost-gold text-[10px]">
                    Catering Inquiry
                  </Link>
                </div>
              </FadeInView>
            </div>

            {/* Map */}
            <FadeInView delay={0.2} from="right">
              <div
                className="h-[500px] rounded-sm overflow-hidden gold-border-glow"
                style={{ border: "1px solid rgba(201,162,39,0.2)" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.0!2d-117.15!3d32.89!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCharminar+Restaurant!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(70%) invert(5%) contrast(90%)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Charminar Restaurant Map"
                />
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-4xl mx-auto px-6">
          <FadeInView>
            <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold text-center mb-4">
              Quick Answers
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-cream-100 text-center mb-12"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Frequently Asked Questions
            </h2>
          </FadeInView>

          <div className="space-y-4">
            {faq.map((item, i) => (
              <FadeInView key={item.q} delay={i * 0.07} from="bottom">
                <div className="menu-card p-6">
                  <p className="text-cream-200 font-semibold mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                    {item.q}
                  </p>
                  <p className="text-cream-400/60 text-sm leading-relaxed">{item.a}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
