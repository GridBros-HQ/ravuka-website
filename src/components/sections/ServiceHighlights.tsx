import Link from "next/link";

import Container from "@/components/layout/Container";
import { getCardTone } from "@/lib/card-tones";
import { glassBase } from "@/lib/glass";
import { cn } from "@/lib/cn";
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
    ...getServiceCard("websites", "/services#websites", "browser"),
  },
  {
    ...getServiceCard("custom-software", "/services#custom-software", "code"),
  },
  {
    ...getServiceCard("mobile-apps", "/services#mobile-apps", "phone"),
  },
  {
    ...getServiceCard("ai-automation", "/services#ai-automation", "chip"),
  },
  {
    ...getServiceCard("design", "/services#design", "book"),
  },
  {
    ...getServiceCard("consulting", "/services#consulting", "headset"),
  },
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
    case "phone":
      return (
        <svg {...commonProps}>
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <path d="M11 18h2" />
        </svg>
      );
    case "book":
      return (
        <svg {...commonProps}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5v-16Z" />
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
        <h2 className="text-center font-display text-3xl font-bold text-brand-green">
          What we do
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 bg-brand-cognac" />
        <p className="mx-auto mt-3 max-w-2xl text-center text-brand-ink/80">
          Software solutions and technology services we deliver for clients.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((card, index) => {
            const tone = getCardTone(index);

            return (
              <Link
                key={card.href}
                href={card.href}
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                className={cn(
                  "group flex h-full flex-col rounded-2xl p-5",
                  glassBase,
                  tone.background,
                  tone.border,
                  tone.body,
                  "motion-safe:transition-transform hover:shadow-2xl motion-safe:hover:-translate-y-0.5 motion-safe:animate-fade-up focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-current/30 bg-current/15 text-inherit">
                    <ServiceIcon name={card.icon} />
                  </span>
                </div>
                <h3
                  className={cn(
                    "mt-4 min-h-[3.5rem] line-clamp-2 text-balance font-display text-lg font-bold",
                    tone.heading,
                  )}
                >
                  {card.title}
                </h3>
                <p className={cn("mt-2 text-sm", tone.body)}>{card.summary}</p>
                {card.slug === "websites" && (
                  <p className={cn("mt-2 text-sm font-semibold", tone.body)}>
                    From KES 10,000
                  </p>
                )}
                <span
                  className={cn(
                    "mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold underline underline-offset-4",
                    tone.accent,
                  )}
                >
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
