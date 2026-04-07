"use client";

interface SteamProps {
  count?: number;
  className?: string;
}

export default function SteamEffect({ count = 5, className = "" }: SteamProps) {
  const wisps = Array.from({ length: count }, (_, i) => i);

  return (
    <div
      className={`absolute pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {wisps.map((i) => {
        const delay = i * 0.7;
        const duration = 3.5 + i * 0.4;
        const left = 15 + i * (70 / Math.max(count - 1, 1));
        const width = 14 + (i % 3) * 6;
        const isAlt = i % 2 === 0;

        return (
          <div
            key={i}
            className="absolute bottom-0"
            style={{
              left: `${left}%`,
              width: `${width}px`,
              height: "100%",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50% 50% 20% 20%",
                background:
                  "radial-gradient(ellipse at center, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
                filter: "blur(4px)",
                animation: `${isAlt ? "steam-drift" : "steam-rise"} ${duration}s ease-in-out ${delay}s infinite`,
                transformOrigin: "bottom center",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
