export const glassTones = {
  neutral: "border-white/20 bg-brand-navy/55 md:bg-white/10",
  pink: "border-brand-pink/40 bg-linear-to-br from-brand-pink/25 via-brand-navy/60 to-brand-purple/25",
  cyan: "border-brand-cyan/40 bg-linear-to-br from-brand-cyan/20 via-brand-navy/60 to-brand-purple/25",
  purple: "border-brand-purple/60 bg-linear-to-br from-brand-purple/35 via-brand-navy/60 to-brand-pink/20",
  orange: "border-brand-orange/40 bg-linear-to-br from-brand-orange/25 via-brand-navy/60 to-brand-pink/25",
  yellow: "border-brand-yellow/40 bg-linear-to-br from-brand-yellow/15 via-brand-navy/60 to-brand-orange/20",
} as const;

export type GlassTone = keyof typeof glassTones;

export const glassToneOrder: GlassTone[] = ["pink", "cyan", "purple", "orange", "yellow"];

export const glassBase = "border shadow-lg shadow-black/20 md:backdrop-blur-md";
