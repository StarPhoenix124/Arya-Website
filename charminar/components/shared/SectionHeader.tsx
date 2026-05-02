import FadeInView from "@/components/effects/FadeInView";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleItalic?: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  titleItalic,
  subtitle,
  center = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-14 md:mb-18 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <FadeInView delay={0.05}>
          <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-semibold mb-4">
            {eyebrow}
          </p>
        </FadeInView>
      )}
      <FadeInView delay={0.12}>
        <h2
          className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 ${
            light ? "text-cream-100" : "text-cream-200"
          }`}
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {title}
          {titleItalic && (
            <em className="text-gradient-gold not-italic block md:inline ml-0 md:ml-3">
              {titleItalic}
            </em>
          )}
        </h2>
      </FadeInView>
      {subtitle && (
        <FadeInView delay={0.2}>
          <p
            className={`max-w-2xl mx-auto text-lg leading-relaxed ${
              center ? "mx-auto" : ""
            } ${light ? "text-cream-300/70" : "text-cream-400/60"}`}
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {subtitle}
          </p>
        </FadeInView>
      )}

      <FadeInView delay={0.28}>
        <div className="divider-gold mt-8 max-w-xs mx-auto">
          <span className="text-gold-500 text-sm">✦</span>
          <span className="text-gold-600 text-xs">✦</span>
          <span className="text-gold-500 text-sm">✦</span>
        </div>
      </FadeInView>
    </div>
  );
}
