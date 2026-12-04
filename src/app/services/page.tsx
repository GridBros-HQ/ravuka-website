import Container from "@/components/layout/Container";
import Faq from "@/components/sections/Faq";
import PageHeader from "@/components/sections/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { faqs } from "@/content/faqs";
import { services } from "@/content/services";
import { siteUrl } from "@/lib/site-url";

const groups = ["Websites", "Software", "Design", "Support"] as const;

const groupAnchors = {
  Websites: "websites",
  Software: "custom-software",
  Design: "design",
  Support: "care-plans",
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const metadata = {
  title: "Digital Services in Kenya",
  description:
    "Custom software development in Kenya, website design and development, mobile app development, business systems, AI and automation, dashboards, design, support.",
  alternates: { canonical: "/services" },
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

          {groups.map((group) => {
            const groupServices = services.filter(
              (service) => service.group === group,
            );
            const isSingleService = groupServices.length === 1;
            const gridClassName =
              groupServices.length === 3
                ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch"
                : groupServices.length === 1
                  ? "grid gap-6 items-stretch"
                  : "grid gap-6 md:grid-cols-2 items-stretch";

            return (
              <section className="mb-12 last:mb-0" key={group}>
                <h2 className="mb-5 font-display text-2xl font-bold text-brand-green">
                  {group}
                </h2>
                <div className={gridClassName}>
                  {groupServices.map((service) => (
                    <Card
                      as="article"
                      id={service.slug}
                      interactive
                      tone="yellow"
                      className="flex h-full flex-col border-t-4 border-t-brand-cognac scroll-mt-[var(--header-h)] p-6 sm:p-8"
                      key={service.slug}
                    >
                      <div
                        className={
                          isSingleService
                            ? "grid flex-1 gap-8 lg:grid-cols-2"
                            : "flex h-full flex-col"
                        }
                      >
                        <div className="flex flex-col">
                          <h3 className="text-balance font-display text-2xl font-bold text-brand-green">
                            {service.title}
                          </h3>
                          {service.slug === "websites" && (
                            <div className="mt-4">
                              <Badge variant="yellow">
                                Websites from KES 10,000
                              </Badge>
                            </div>
                          )}
                          <p className="mt-2 text-base text-brand-ink/80">
                            {service.summary}
                          </p>
                          {service.slug === "websites" && (
                            <p className="mt-3 text-sm text-brand-ink/80">
                              The starting price covers a simple site of up to
                              3 pages, mobile-friendly, with a contact form and
                              WhatsApp button. Domain and hosting are billed
                              separately. Final price depends on pages and
                              features.
                            </p>
                          )}
                          {!isSingleService && (
                            <>
                              <h4 className="mt-6 font-display text-lg font-bold text-brand-green">
                                What&apos;s included
                              </h4>
                              <ul className="mt-3 space-y-2 text-base text-brand-ink">
                                {service.items.map((item) => (
                                  <li
                                    className="flex items-start gap-3"
                                    key={item}
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 size-2 rounded-full bg-brand-cognac shrink-0"
                                    />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-6 text-sm text-brand-ink/80">
                                <strong className="font-semibold text-brand-ink">
                                  Who it&apos;s for:
                                </strong>{" "}
                                {service.audience}
                              </p>
                            </>
                          )}
                          <div className="mt-auto pt-8">
                            <Button href="/contact">{service.cta}</Button>
                          </div>
                        </div>
                        {isSingleService && (
                          <div>
                            <h4 className="mt-6 font-display text-lg font-bold text-brand-green">
                              What&apos;s included
                            </h4>
                            <ul className="mt-3 space-y-2 text-base text-brand-ink">
                              {service.items.map((item) => (
                                <li
                                  className="flex items-start gap-3"
                                  key={item}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 size-2 rounded-full bg-brand-cognac shrink-0"
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                            <p className="mt-6 text-sm text-brand-ink/80">
                              <strong className="font-semibold text-brand-ink">
                                Who it&apos;s for:
                              </strong>{" "}
                              {service.audience}
                            </p>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </Container>
      </section>
      <Faq />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
