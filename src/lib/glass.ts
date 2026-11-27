export const glassTones = {
  neutral: "border-white/30 bg-linear-to-br from-brand-purple/30 via-brand-navy/60 to-brand-pink/20 shadow-brand-purple/25",
  pink: "border-brand-pink/70 bg-linear-to-br from-brand-pink/50 via-brand-purple/35 to-brand-navy/65 shadow-brand-pink/30",
  cyan: "border-brand-cyan/70 bg-linear-to-br from-brand-cyan/35 via-brand-purple/35 to-brand-navy/65 shadow-brand-cyan/25",
  purple: "border-brand-purple/80 bg-linear-to-br from-brand-purple/55 via-brand-pink/25 to-brand-navy/65 shadow-brand-purple/35",
  orange: "border-brand-orange/70 bg-linear-to-br from-brand-orange/45 via-brand-pink/30 to-brand-purple/40 shadow-brand-orange/25",
  yellow: "border-brand-yellow/60 bg-linear-to-br from-brand-yellow/35 via-brand-orange/25 to-brand-purple/40 shadow-brand-yellow/20",
} as const;

export type GlassTone = keyof typeof glassTones;

export const glassToneOrder: GlassTone[] = ["pink", "cyan", "purple", "orange", "yellow"];

export const glassBase = "border shadow-xl md:backdrop-blur-md";
