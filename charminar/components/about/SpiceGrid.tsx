import FadeInView from "@/components/effects/FadeInView";

const spices = [
  { name: "Saffron",        desc: "The golden thread — adds color, fragrance, and royalty to our biryanis.",   color: "#F5A623" },
  { name: "Kashmiri Mirch", desc: "Deep crimson heat. Rich color without overpowering burn.",                  color: "#C62828" },
  { name: "Cardamom",       desc: "Warm, floral top note that lifts every masala.",                            color: "#4CAF50" },
  { name: "Star Anise",     desc: "Carries the signature depth of Hyderabadi biryani.",                        color: "#795548" },
  { name: "Kewra Water",    desc: "Distilled from pandanus flowers — the finishing touch of the biryani.",      color: "#81C784" },
  { name: "Black Cardamom", desc: "Smoky, camphor-like — the secret behind bold kormas.",                      color: "#424242" },
];

export default function SpiceGrid() {
  return (
    <section className="py-24 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInView delay={0.05}>
          <p className="text-gold-500 text-[10px] tracking-[0.45em] uppercase font-semibold text-center mb-4">
            Our Palette
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-cream-100 text-center mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            The Spice Vocabulary
          </h2>
          <p
            className="text-cream-400/55 text-xl text-center max-w-xl mx-auto mb-14"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Every dish is a sentence. These are the words we use.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {spices.map((spice, i) => (
            <FadeInView key={spice.name} delay={i * 0.07} from="bottom">
              <div className="menu-card p-6 group">
                <div
                  className="w-3 h-3 rounded-full mb-4 group-hover:scale-125 transition-transform"
                  style={{ background: spice.color, boxShadow: `0 0 12px ${spice.color}40` }}
                />
                <h3
                  className="text-cream-200 font-bold text-lg mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {spice.name}
                </h3>
                <p className="text-cream-400/55 text-sm leading-relaxed">{spice.desc}</p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
