import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { scholaraxFeatures, scholaraxUrl } from "@/content/scholarax";
import { cn } from "@/lib/cn";
import { glassBase, glassTones } from "@/lib/glass";

export default function FeaturedProduct() {
  return (
    <section
      id="scholarax"
      className="relative scroll-mt-[var(--header-h)] border-t border-brand-green/10 py-16 sm:py-24"
    >
      <Container>
        <div className="text-center">
          <Image
            src="/brand/scholarax-logo.svg"
            alt="Scholarax"
            width={192}
            height={60}
            className="mx-auto mb-4 h-12 w-auto"
          />
          <Badge variant="pink">Live</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold text-brand-green">
            Scholarax
          </h2>
          <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 bg-brand-cognac" />
          <p className="mx-auto mt-3 max-w-2xl text-center font-display text-xl font-bold text-brand-green">
            Run the school. Not the paperwork.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-center text-brand-ink/80">
            A school management system built for Kenyan schools, bringing fees, grades and daily
            school records into one place.
          </p>
        </div>
        <div
          className={cn(
            "relative isolate overflow-hidden mx-auto mt-10 max-w-5xl rounded-2xl p-6 sm:p-10",
            glassBase,
            glassTones.pink,
          )}
        >
          <Image
            src="/brand/scholarax-mark.svg"
            alt=""
            aria-hidden="true"
            width={520}
            height={520}
            className="pointer-events-none absolute -bottom-24 -right-16 z-0 w-[22rem] max-w-none opacity-15 sm:w-[30rem]"
          />
          <div className="relative z-10">
            <h3 className="font-display text-lg font-bold text-inherit">
              Features
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {scholaraxFeatures.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 rounded-xl border border-current/20 p-4 text-inherit"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 size-2 shrink-0 rounded-full bg-current/60"
                  />
                  {capability}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                href={scholaraxUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Scholarax (opens in a new tab)"
              >
                Visit Scholarax
              </Button>
              <Button href="/contact" size="lg" variant="outline">
                Talk to us about Scholarax
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
