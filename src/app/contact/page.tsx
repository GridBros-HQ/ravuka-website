import Container from "@/components/layout/Container";
import QuoteForm from "@/components/forms/QuoteForm";
import PageHeader from "@/components/sections/PageHeader";
import Card from "@/components/ui/Card";
import {
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconWhatsApp,
} from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: "Contact",
  description: "Tell us about your project, or ask about Scholarax.",
};

function formatWhatsAppNumber(number: string) {
  return `+${number.slice(0, 3)} ${number.slice(3, 6)} ${number.slice(6, 9)} ${number.slice(9)}`;
}

export default function ContactPage() {
  const { email, whatsapp } = siteConfig.contact;
  const { linkedin, instagram, facebook } = siteConfig.social;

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
              <ul className="mt-4 space-y-1">
                {email && (
                  <li className="flex min-h-11 items-center gap-3">
                    <IconMail className="size-6 shrink-0 text-brand-cyan" />
                    <span className="text-white/90">Email:</span>
                    <a
                      aria-label="Email GridBroz"
                      className="min-h-11 min-w-0 break-all py-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                      href={`mailto:${email}`}
                    >
                      {email}
                    </a>
                  </li>
                )}
                {whatsapp && (
                  <li className="flex min-h-11 items-center gap-3">
                    <IconWhatsApp className="size-6 shrink-0 text-brand-cyan" />
                    <span className="text-white/90">WhatsApp:</span>
                    <a
                      aria-label="Chat with GridBroz on WhatsApp (opens in a new tab)"
                      className="min-h-11 py-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                      href={`https://wa.me/${whatsapp}?text=Hello%20GridBroz%2C%20I%20would%20like%20to%20ask%20about%20your%20services.`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {formatWhatsAppNumber(whatsapp)}
                    </a>
                  </li>
                )}
                {linkedin && (
                  <li className="flex min-h-11 items-center gap-3">
                    <IconLinkedIn className="size-6 shrink-0 text-brand-cyan" />
                    <span className="text-white/90">LinkedIn:</span>
                    <a
                      aria-label="GridBroz on LinkedIn (opens in a new tab)"
                      className="min-h-11 py-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                )}
                {instagram && (
                  <li className="flex min-h-11 items-center gap-3">
                    <IconInstagram className="size-6 shrink-0 text-brand-cyan" />
                    <span className="text-white/90">Instagram:</span>
                    <a
                      aria-label="GridBroz on Instagram (opens in a new tab)"
                      className="min-h-11 py-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                      href={instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </li>
                )}
                {facebook && (
                  <li className="flex min-h-11 items-center gap-3">
                    <IconFacebook className="size-6 shrink-0 text-brand-cyan" />
                    <span className="text-white/90">Facebook:</span>
                    <a
                      aria-label="GridBroz on Facebook (opens in a new tab)"
                      className="min-h-11 py-2 text-brand-cyan underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                      href={facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Facebook
                    </a>
                  </li>
                )}
              </ul>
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
