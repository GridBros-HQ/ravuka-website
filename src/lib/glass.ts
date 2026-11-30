export const glassTones = {
  neutral: "bg-brand-green-deep border-white/15 text-white",
  pink: "bg-linear-to-br from-brand-cognac to-brand-green-soft border-white/15 text-white shadow-black/30",
  cyan: "bg-linear-to-br from-brand-green-soft to-brand-green border-white/15 text-white shadow-black/30",
  purple: "bg-linear-to-br from-brand-green to-brand-cognac/70 border-white/15 text-white shadow-black/30",
  orange: "bg-linear-to-br from-brand-cognac-light to-brand-sand border-black/10 text-brand-ink shadow-black/30",
  yellow: "bg-linear-to-br from-brand-sand to-brand-cream border-black/10 text-brand-ink shadow-black/30",
} as const;

export type GlassTone = keyof typeof glassTones;

export const glassToneOrder: GlassTone[] = ["pink", "cyan", "purple", "orange", "yellow"];

export const glassBase = "relative isolate overflow-hidden border shadow-xl";
