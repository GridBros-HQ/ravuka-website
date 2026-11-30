import Container from "@/components/layout/Container";
import PageHeader from "@/components/sections/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { services } from "@/content/services";
import { glassToneOrder } from "@/lib/glass";

const groups = ["Websites", "Software", "Design", "Training", "Support"] as const;

const groupAnchors = {
  Websites: "websites",
  Software: "custom-software",
  Design: "design",
  Training: "training",
  Support: "care-plans",
};

export const metadata = {
  title: "Services",
  description:
    "Custom technology solutions for businesses and organisations, from websites to AI-powered tools.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="Custom technology solutions for businesses and organisations, from websites to AI-powered tools."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <nav
            aria-label="Service groups"
            className="mb-10 flex flex-nowrap gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {groups.map((group) => (
              <Button
                key={group}
                variant="outlineGreen"
                size="md"
                href={`#${groupAnchors[group]}`}
              >
                {group}
              </Button>
            ))}
          </nav>

          {groups.map((group) => (
            <section className="mb-12 last:mb-0" key={group}>
              <h2 className="mb-5 font-display text-2xl font-bold text-brand-green">
                {group}
              </h2>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {services
                  .filter((service) => service.group === group)
                  .map((service, index) => (
                    <Card
                      as="article"
                      id={service.slug}
                      interactive
                      tone={glassToneOrder[index % glassToneOrder.length]}
                      className="flex flex-col scroll-mt-[var(--header-h)]"
                      key={service.slug}
                    >
                      <h3 className="font-display text-xl font-bold text-inherit">
                        {service.title}
                      </h3>
                      {service.slug === "websites" && (
                        <div className="mt-4">
                          <Badge variant="yellow">
                            Websites from KES 10,000
                          </Badge>
                        </div>
                      )}
                      <p className="mt-3 text-inherit opacity-90">
                        {service.summary}
                      </p>
                      {service.slug === "websites" && (
                        <p className="mt-3 text-sm text-inherit opacity-90">
                          The starting price covers a simple site of up to 3
                          pages, mobile-friendly, with a contact form and
                          WhatsApp button. Domain and hosting are billed
                          separately. Final price depends on pages and features.
                        </p>
                      )}
                      <h4 className="mt-5 font-display text-sm font-bold text-inherit">
                        What&apos;s included
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {service.items.map((item) => (
                          <li
                            className="flex items-start gap-3 text-inherit opacity-90"
                            key={item}
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-2 shrink-0 rounded-full bg-current/60"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-5 text-sm text-inherit opacity-90">
                        <strong>Who it&apos;s for:</strong> {service.audience}
                      </p>
                      <div className="mt-auto pt-6">
                        <Button href="/contact">{service.cta}</Button>
                      </div>
                    </Card>
                  ))}
              </div>
            </section>
          ))}
        </Container>
      </section>
    </>
  );
}
