import Container from "@/components/layout/Container";
import { team } from "@/content/team";
import PageHeader from "@/components/sections/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { glassToneOrder } from "@/lib/glass";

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
            <Card as="article" tone={glassToneOrder[0]}>
              <h2 className="font-display text-xl font-bold text-inherit">
                Our own software products
              </h2>
              <p className="mt-3 text-inherit opacity-90">
                We design, build and maintain our own software products, starting with Scholarax, a
                school management system for Kenyan schools, which is live today.
              </p>
            </Card>
            <Card as="article" tone={glassToneOrder[1]}>
              <h2 className="font-display text-xl font-bold text-inherit">
                Services for clients
              </h2>
              <p className="mt-3 text-inherit opacity-90">
                We build websites, online stores, custom software and
                AI-powered tools for clients, and provide consulting and
                technical support.
              </p>
            </Card>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-brand-green">
              Our ambition
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-brand-ink/80">
              To grow Ravuka into a recognised technology brand with multiple
              software products serving businesses and organisations.
            </p>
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
            <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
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
                    className="text-center"
                  >
                    <div
                      aria-hidden="true"
                      className="mx-auto flex size-16 items-center justify-center rounded-full border border-brand-green/30 bg-brand-green/10 font-display text-xl font-bold text-brand-green"
                    >
                      {initials}
                    </div>
                    <h3 className="mt-4 break-words text-balance font-display text-lg font-bold text-brand-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-brand-ink/70">{member.role}</p>
                    {member.role === "Founder and CEO" && (
                      <a
                        aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
                        className="mt-3 inline-block min-h-11 py-2 text-sm font-semibold text-brand-cyan underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                        href="https://www.linkedin.com/in/cornellious-saiyalel-19b234339"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn
                      </a>
                    )}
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
