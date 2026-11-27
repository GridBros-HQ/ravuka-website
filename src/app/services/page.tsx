import Container from "@/components/layout/Container";
import PageHeader from "@/components/sections/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { services } from "@/content/services";
import { glassToneOrder } from "@/lib/glass";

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
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Card
                as="article"
                id={service.slug}
                interactive
                tone={glassToneOrder[index % glassToneOrder.length]}
                className="flex flex-col scroll-mt-24"
                key={service.slug}
              >
                <h2 className="font-display text-xl font-bold text-inherit">
                  {service.title}
                </h2>
                <p className="mt-3 text-inherit opacity-90">{service.summary}</p>
                <ul className="mt-5 space-y-2">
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
              </Card>
            ))}
          </div>
          {/* TODO: add project examples when we have permission to show them */}
          <div className="mt-12 flex justify-center">
            <Button size="lg" href="/contact">
              Request a quotation
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
