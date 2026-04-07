import { Clock, Award, ChefHat, Heart } from "lucide-react";

const items = [
  { icon: <ChefHat size={18} className="text-gold-400" />, text: "Chef-Crafted Recipes" },
  { icon: <Clock size={18} className="text-gold-400" />, text: "Slow Dum Cooking" },
  { icon: <Award size={18} className="text-gold-400" />, text: "15+ Years in San Diego" },
  { icon: <Heart size={18} className="text-gold-400" />, text: "Family-Owned & Operated" },
];

export default function TrustStrip() {
  return (
    <div className="bg-charcoal-700 border-y border-gold-500/12 py-5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between gap-6 md:gap-4">
          {items.map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              {icon}
              <span className="text-cream-400/65 text-xs tracking-wide font-medium">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
