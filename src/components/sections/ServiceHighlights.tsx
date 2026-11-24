import Link from "next/link";

import Badge from "@/components/ui/Badge";
import Container from "@/components/layout/Container";
import { services } from "@/content/services";

function getServiceCard(slug: string, href: string, icon: string) {
  const service = services.find((entry) => entry.slug === slug);
  if (!service) {
    throw new Error(`Missing service entry: ${slug}`);
  }

  return { ...service, href, icon };
}

const serviceCards = [
  {
    title: "GridBroz POS",
    summary:
      "Point-of-sale and business management for retail shops and small businesses in Kenya.",
    href: "/products",
    icon: "bag",
    badge: "In development",
  },
  {
    title: "Websites and E-commerce",
    summary:
      "Professional websites and online stores for businesses and organisations.",
    href: "/services#websites",
    icon: "browser",
  },
  { ...getServiceCard("custom-software", "/services#custom-software", "code"), title: "Custom Software" },
  { ...getServiceCard("ai-automation", "/services#ai-automation", "chip"), title: "AI and Automation" },
  { ...getServiceCard("consulting", "/services#consulting", "headset"), title: "Consulting and Support" },
];

function ServiceIcon({ name }: { name: string }) {
  const commonProps = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "bag":
      return (
        <svg {...commonProps}>
          <path d="M5 8h14l1 12H4L5 8Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case "browser":
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M7 6.5h.01M10 6.5h.01M13 6.5h.01" />
        </svg>
      );
    case "code":
      return (
        <svg {...commonProps}>
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      );
    case "chip":
      return (
        <svg {...commonProps}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 9h6v6H9zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
          <path d="M4 13h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2Zm16 0h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2ZM17 19a5 5 0 0 1-5 3" />
        </svg>
      );
  }
}

export default function ServiceHighlights() {
  return (
    <section
      id="highlights"
      className="relative scroll-mt-[var(--header-h)] py-16 sm:py-24"
    >
      <Container>
        <h2 className="text-center font-display text-3xl font-bold text-white">
          What we do
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-white/80">
          Software products we build and services we deliver for clients.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {serviceCards.map((card, index) => (
            <Link
              key={card.href}
              href={card.href}
              style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              className="group flex h-full flex-col rounded-2xl border border-white/15 bg-brand-navy/70 p-5 motion-safe:transition-[transform,border-color,box-shadow] hover:border-white/30 hover:shadow-lg hover:shadow-brand-pink/20 lg:bg-white/10 lg:backdrop-blur-sm motion-safe:hover:-translate-y-1 motion-safe:animate-fade-up"
            >
              <div className="flex items-center gap-2">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-brand-cyan">
                  <ServiceIcon name={card.icon} />
                </span>
                {"badge" in card && (
                  <Badge
                    variant="pink"
                    className="ml-auto whitespace-nowrap px-2 py-1 text-[0.65rem]"
                  >
                    {card.badge}
                  </Badge>
                )}
              </div>
              <h3 className="mt-4 min-h-[3.5rem] text-balance font-display text-lg font-bold text-white">
                {card.title === "Websites and E-commerce" ? (
                  <>
                    Websites and <span className="whitespace-nowrap">E-commerce</span>
                  </>
                ) : (
                  card.title
                )}
              </h3>
              <p className="mt-2 text-sm text-white/80">{card.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-brand-cyan">
                Learn more <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
