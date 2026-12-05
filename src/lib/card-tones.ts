const cardTones = [
  {
    background: "bg-linear-to-br from-brand-green to-brand-green-deep",
    heading: "text-brand-cream",
    body: "text-brand-cream/90",
    accent: "text-brand-cream",
    border: "border-brand-cream/20",
  },
  {
    background: "bg-linear-to-br from-brand-cream to-brand-sand",
    heading: "text-brand-green",
    body: "text-brand-ink",
    accent: "text-brand-cognac",
    border: "border-brand-green/25",
  },
  {
    background: "bg-linear-to-br from-brand-cognac to-brand-cognac-deep",
    heading: "text-brand-cream",
    body: "text-brand-cream/90",
    accent: "text-brand-cream",
    border: "border-brand-cream/20",
  },
] as const;

export function getCardTone(index: number) {
  return cardTones[index % cardTones.length];
}
