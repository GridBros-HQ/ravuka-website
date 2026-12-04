import Image from "next/image";
import Container from "@/components/layout/Container";
import PageHeader from "@/components/sections/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { scholaraxFeatures, scholaraxUrl } from "@/content/scholarax";

export const metadata = {
  title: "Ravuka Project Portfolio",
  description:
    "Browse projects Ravuka Technologies has built and is permitted to share, including Scholarax, a live school management system built for Kenyan schools.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Portfolio"
        intro="Projects we have built and are permitted to share."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <Card
            as="article"
            tone="yellow"
            className="mx-auto max-w-3xl border-t-4 border-t-brand-cognac p-6 sm:p-8"
          >
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="green">Our own product</Badge>
              <Badge variant="pink">Live</Badge>
            </div>
            <div className="mt-5 flex justify-center">
              <Image
                src="/brand/scholarax-logo.svg"
                width={323}
                height={100}
                className="h-12 w-auto"
                alt="Scholarax"
              />
            </div>
            <h2 className="mt-4 text-center font-display text-2xl font-bold text-brand-green">
              Scholarax
            </h2>
            <p className="mt-3 text-center text-brand-ink/80">
              A school management system built for Kenyan schools, bringing
              fees, grades and daily school records into one place. Designed
              and built by the Ravuka founding team.
            </p>
            <ul className="mx-auto mt-5 max-w-2xl space-y-2 text-brand-ink">
              {scholaraxFeatures.slice(0, 3).map((feature) => (
                <li className="flex items-start gap-3" key={feature}>
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-brand-cognac"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                href={scholaraxUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Scholarax (opens in a new tab)"
              >
                Visit Scholarax
              </Button>
              <Button variant="outlineGreen" href="/products">
                See product details
              </Button>
            </div>
          </Card>
          <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-center text-sm text-brand-ink/70">
              More projects will be added here as we have permission to share
              them.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/contact">Discuss your project</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
