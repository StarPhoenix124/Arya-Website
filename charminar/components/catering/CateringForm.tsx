"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const eventTypes = [
  "Wedding / Reception",
  "Corporate Event",
  "Birthday / Anniversary",
  "Graduation",
  "Religious Celebration",
  "Festival / Gala",
  "Private Dinner",
  "Other",
];

export default function CateringForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network delay — replace with real form submission
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="menu-card p-12 text-center"
      >
        <CheckCircle size={48} className="text-gold-400 mx-auto mb-5" />
        <h3
          className="text-cream-100 text-2xl font-bold mb-3"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Request Received!
        </h3>
        <p className="text-cream-400/60 leading-relaxed max-w-sm mx-auto">
          Thank you for your inquiry. Our catering team will review your event 
          details and be in touch within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="menu-card p-8 space-y-6">
      {/* Name & Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-cream-400/60 text-xs tracking-widest uppercase mb-2">
            Full Name *
          </label>
          <input
            required
            type="text"
            placeholder="Your name"
            className="w-full bg-charcoal-700/50 border border-gold-500/20 text-cream-200 text-sm px-4 py-3 rounded-sm placeholder:text-cream-400/30 focus:border-gold-500/60 focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-cream-400/60 text-xs tracking-widest uppercase mb-2">
            Email *
          </label>
          <input
            required
            type="email"
            placeholder="your@email.com"
            className="w-full bg-charcoal-700/50 border border-gold-500/20 text-cream-200 text-sm px-4 py-3 rounded-sm placeholder:text-cream-400/30 focus:border-gold-500/60 focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label className="block text-cream-400/60 text-xs tracking-widest uppercase mb-2">
          Phone Number *
        </label>
        <input
          required
          type="tel"
          placeholder="(619) 000-0000"
          className="w-full bg-charcoal-700/50 border border-gold-500/20 text-cream-200 text-sm px-4 py-3 rounded-sm placeholder:text-cream-400/30 focus:border-gold-500/60 focus:outline-none transition-colors"
        />
      </div>

      {/* Event type & date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-cream-400/60 text-xs tracking-widest uppercase mb-2">
            Event Type *
          </label>
          <select
            required
            className="w-full bg-charcoal-700/50 border border-gold-500/20 text-cream-200 text-sm px-4 py-3 rounded-sm focus:border-gold-500/60 focus:outline-none transition-colors appearance-none"
          >
            <option value="" className="bg-charcoal-800">Select event type</option>
            {eventTypes.map((t) => (
              <option key={t} value={t} className="bg-charcoal-800">{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-cream-400/60 text-xs tracking-widest uppercase mb-2">
            Event Date *
          </label>
          <input
            required
            type="date"
            className="w-full bg-charcoal-700/50 border border-gold-500/20 text-cream-200 text-sm px-4 py-3 rounded-sm focus:border-gold-500/60 focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Guests */}
      <div>
        <label className="block text-cream-400/60 text-xs tracking-widest uppercase mb-2">
          Expected Guest Count *
        </label>
        <select
          required
          className="w-full bg-charcoal-700/50 border border-gold-500/20 text-cream-200 text-sm px-4 py-3 rounded-sm focus:border-gold-500/60 focus:outline-none transition-colors appearance-none"
        >
          <option value="" className="bg-charcoal-800">Select range</option>
          {["Under 30", "30 – 80", "80 – 150", "150 – 300", "300 – 500", "500+"].map((r) => (
            <option key={r} value={r} className="bg-charcoal-800">{r}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-cream-400/60 text-xs tracking-widest uppercase mb-2">
          Tell Us About Your Event
        </label>
        <textarea
          rows={4}
          placeholder="Any dietary requirements, cuisine preferences, or special requests…"
          className="w-full bg-charcoal-700/50 border border-gold-500/20 text-cream-200 text-sm px-4 py-3 rounded-sm placeholder:text-cream-400/30 focus:border-gold-500/60 focus:outline-none transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold w-full py-4 text-xs tracking-widest"
      >
        <span>{loading ? "Sending…" : "Send Inquiry"}</span>
      </button>
    </form>
  );
}
