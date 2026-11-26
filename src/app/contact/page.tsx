import Container from "@/components/layout/Container";
import QuoteForm from "@/components/forms/QuoteForm";
import PageHeader from "@/components/sections/PageHeader";
import Card from "@/components/ui/Card";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: "Contact",
  description: "Tell us about your project, or ask about Scholarax.",
};

export default function ContactPage() {
  const { email, whatsapp } = siteConfig.contact;
  const { linkedin } = siteConfig.social;

  return (
    <>
      <PageHeader
        title="Contact"
        intro="Tell us about your project, or ask about Scholarax."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card as="article" tone="cyan">
              <h2 className="font-display text-xl font-bold text-white">
                Get in touch
              </h2>
              {email && (
                <a
                  aria-label="Email GridBroz"
                  className="mt-4 flex min-h-11 items-center gap-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                  href={`mailto:${email}`}
                >
                  <span className="text-white/70">Email:</span>
                  {email}
                </a>
              )}
              {linkedin && (
                <a
                  aria-label="GridBroz on LinkedIn (opens in a new tab)"
                  className="mt-1 flex min-h-11 items-center gap-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-white/70">LinkedIn:</span>
                  GridBroz Technologies
                </a>
              )}
              {whatsapp && (
                <a
                  className="mt-1 flex min-h-11 items-center gap-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-white/70">WhatsApp:</span>
                  Chat on WhatsApp
                </a>
              )}
            </Card>
            <Card as="article" tone="purple">
              <h2 className="font-display text-xl font-bold text-white">
                Request a quotation
              </h2>
              <p className="mt-3 text-white/80">
                To help us respond quickly, include:
              </p>
              <ul className="mt-5 space-y-2">
                {[
                  "The type of project (website, online store, custom software, AI or automation)",
                  "What you want to achieve",
                  "Your preferred timeline",
                ].map((item) => (
                  <li
                    className="flex items-start gap-3 text-white/90"
                    key={item}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-2 shrink-0 rounded-full bg-brand-cyan"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <QuoteForm />
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
