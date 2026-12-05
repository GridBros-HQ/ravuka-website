import Container from "@/components/layout/Container";
import { team } from "@/content/team";
import PageHeader from "@/components/sections/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { getCardTone } from "@/lib/card-tones";

export const metadata = {
  title: "About Ravuka",
  description:
    "Learn about Ravuka Technologies, a software company building products and client solutions, including websites, online stores, custom software and AI tools.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Ravuka Technologies"
        intro="A software and technology company building products and solutions that businesses can depend on."
      />
      <section className="py-16 sm:py-20">
        <Container className="space-y-16">
          <div className="grid gap-6 md:grid-cols-2">
            {[0, 2].map((toneIndex) => {
              const tone = getCardTone(toneIndex);
              const isProducts = toneIndex === 0;

              return (
                <article
                  key={toneIndex}
                  className={cn(
                    "relative isolate overflow-hidden rounded-2xl border p-6 shadow-xl",
                    tone.background,
                    tone.border,
                    tone.body,
                  )}
                >
                  <h2 className={cn("font-display text-xl font-bold", tone.heading)}>
                    {isProducts
                      ? "Our own software products"
                      : "Services for clients"}
                  </h2>
                  <p className={cn("mt-3", tone.body)}>
                    {isProducts
                      ? "We design, build and maintain our own software products, starting with Scholarax, a school management system for Kenyan schools, which is live today."
                      : "We build websites, online stores, custom software and AI-powered tools for clients, and provide consulting and technical support."}
                  </p>
                </article>
              );
            })}
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-green">
              Our ambition
            </h2>
            <div className="mt-4 max-w-[72ch] space-y-5 text-xl leading-relaxed text-brand-ink/80">
              <p>
                Ravuka Technologies is building a family of software products
                alongside a professional services practice. Our first product,
                Scholarax, is a school management system built for Kenyan
                schools and live today. Alongside it, we design and build
                websites, online stores, custom software, mobile apps and
                AI-powered tools for businesses and organisations.
              </p>
              <p>
                Our ambition is to grow Ravuka into a recognised technology
                brand with multiple software products serving businesses and
                organisations. We intend to earn that recognition carefully: by
                building reliable software, being honest about what we can
                deliver, and supporting every client and customer after launch.
              </p>
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-green">
              What we stand for
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {[
                "Innovative",
                "Professional",
                "Modern",
                "Reliable",
                "Technology-driven",
                "Creative",
                "Business-focused",
              ].map((word) => (
                <li key={word}>
                  <Badge variant="green">{word}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-green">
              Founding team
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-brand-ink/80">
              Ravuka Technologies is led by a founder and three co-founders.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {team.map((member) => {
                const initials = member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("");

                return (
                  <Card
                    as="li"
                    key={member.name}
                    tone="neutral"
                    className="p-8 text-center sm:p-10"
                  >
                    <div
                      aria-hidden="true"
                      className="mx-auto flex size-28 items-center justify-center rounded-full border border-brand-green/30 bg-brand-green/10 font-display text-2xl font-bold text-brand-green"
                    >
                      {initials}
                    </div>
                    <h3 className="mt-5 break-words text-balance font-display text-2xl font-bold text-brand-ink">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-base text-brand-ink/70">{member.role}</p>
                  </Card>
                );
              })}
            </ul>
          </div>
          {/* TODO: add photos and short bios when available */}
          <div className="text-center">
            <p className="font-display text-2xl font-bold text-brand-green">
              Build Beyond Boundaries.
            </p>
            <Button className="mt-6" href="/contact">
              Get in touch
            </Button>
          </div>
          {/* TODO: add the company story */}
          {/* TODO: add the mission and vision */}
        </Container>
      </section>
    </>
  );
}
