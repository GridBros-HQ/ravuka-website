export const glassTones = {
  neutral: "bg-brand-navy border-white/20 text-white",
  pink: "bg-brand-pink border-white/30 text-brand-navy shadow-brand-pink/40",
  cyan: "bg-brand-cyan border-white/30 text-brand-navy shadow-brand-cyan/40",
  purple: "bg-brand-purple border-white/30 text-white shadow-brand-purple/40",
  orange: "bg-brand-orange border-white/30 text-brand-navy shadow-brand-orange/40",
  yellow: "bg-brand-yellow border-white/30 text-brand-navy shadow-brand-yellow/40",
} as const;

export type GlassTone = keyof typeof glassTones;

export const glassToneOrder: GlassTone[] = ["pink", "cyan", "purple", "orange", "yellow"];

export const glassBase = "border shadow-xl";
