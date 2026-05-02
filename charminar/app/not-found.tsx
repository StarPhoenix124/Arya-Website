import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 40%, #1E0C13 0%, #0A0A0B 70%)" }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(201,162,39,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(201,162,39,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
          animation: "glow-pulse 5s ease-in-out infinite",
        }}
      />

      <div className="relative text-center px-6 max-w-xl">
        {/* Big number */}
        <p
          className="text-[10rem] md:text-[14rem] font-bold leading-none select-none mb-2"
          style={{
            fontFamily: "var(--font-playfair)",
            background: "linear-gradient(135deg, rgba(201,162,39,0.15), rgba(232,201,122,0.08))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </p>

        <div className="divider-gold max-w-xs mx-auto mb-8">
          <span className="text-gold-500 text-sm">✦</span>
          <span className="text-gold-600 text-xs">✦</span>
          <span className="text-gold-500 text-sm">✦</span>
        </div>

        <h1
          className="text-3xl md:text-4xl font-bold text-cream-100 mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Table Not Found.
        </h1>
        <p
          className="text-cream-400/60 text-xl leading-relaxed mb-8"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          This page may have wandered off — like a diner who couldn&apos;t
          resist the biryani before it was ready.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-gold">
            <span className="flex items-center gap-2">
              Back to Home <ArrowRight size={14} />
            </span>
          </Link>
          <Link href="/menu" className="btn-ghost-gold">
            View Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
