const sunset = "bg-linear-to-br from-brand-pink/55 via-brand-purple/50 to-brand-orange/35 border-white/35 shadow-brand-pink/30";

export const glassTones = {
  neutral: sunset,
  pink: sunset,
  cyan: sunset,
  purple: sunset,
  orange: sunset,
  yellow: sunset,
} as const;

export type GlassTone = keyof typeof glassTones;

export const glassToneOrder: GlassTone[] = ["pink", "cyan", "purple", "orange", "yellow"];

export const glassBase = "border shadow-xl md:backdrop-blur-md";
