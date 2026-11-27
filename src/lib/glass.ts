export const glassTones = {
  neutral: "bg-brand-navy border-white/20 text-white",
  pink: "bg-linear-to-br from-brand-pink/90 to-brand-orange/90 border-white/25 text-brand-navy shadow-brand-pink/30",
  cyan: "bg-linear-to-br from-brand-cyan/90 to-brand-pink/90 border-white/25 text-brand-navy shadow-brand-cyan/30",
  purple: "bg-linear-to-br from-brand-purple to-brand-pink/60 border-white/25 text-white shadow-brand-purple/40",
  orange: "bg-linear-to-br from-brand-orange/90 to-brand-yellow/90 border-white/25 text-brand-navy shadow-brand-orange/30",
  yellow: "bg-linear-to-bl from-brand-yellow/90 via-brand-orange/90 to-brand-pink/90 border-white/25 text-brand-navy shadow-brand-yellow/30",
} as const;

export type GlassTone = keyof typeof glassTones;

export const glassToneOrder: GlassTone[] = ["pink", "cyan", "purple", "orange", "yellow"];

export const glassBase = "relative isolate overflow-hidden border shadow-xl before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:content-[''] before:bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.10)_0_2px,transparent_2px_16px)]";
