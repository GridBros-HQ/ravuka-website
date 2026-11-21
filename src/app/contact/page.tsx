import Container from "@/components/layout/Container";
import PageHeader from "@/components/sections/PageHeader";
import Card from "@/components/ui/Card";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: "Contact",
  description: "Tell us about your project, or ask about GridBroz POS.",
};

export default function ContactPage() {
  const { email, whatsapp } = siteConfig.contact;

  return (
    <>
      <PageHeader
        title="Contact"
        intro="Tell us about your project, or ask about GridBroz POS."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Card as="article">
              <h2 className="font-display text-xl font-bold text-white">
                Get in touch
              </h2>
              {email && (
                <p className="mt-4">
                  <span className="text-white/70">Email: </span>
                  <a
                    className="text-brand-cyan underline underline-offset-4 hover:text-white"
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                </p>
              )}
              {whatsapp && (
                <p className="mt-4">
                  <span className="text-white/70">WhatsApp: </span>
                  <a
                    className="text-brand-cyan underline underline-offset-4 hover:text-white"
                    href={`https://wa.me/${whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              )}
              {!email && !whatsapp && (
                <p className="mt-4 text-white/80">
                  Contact details will be published soon.
                </p>
              )}
            </Card>
            <Card as="article">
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
              <p className="mt-4 text-sm text-white/70">
                An online request form is coming soon.
              </p>
            </Card>
          </div>
          {/* TODO: quotation form with validation and email delivery in a later task */}
        </Container>
      </section>
    </>
  );
}
