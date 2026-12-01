import Container from "@/components/layout/Container";
import QuoteForm from "@/components/forms/QuoteForm";
import PageHeader from "@/components/sections/PageHeader";
import Card from "@/components/ui/Card";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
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
              <h2 className="font-display text-xl font-bold text-inherit">
                Get in touch
              </h2>
              <ul className="mt-4 space-y-3">
                {email && (
                  <li className="flex min-h-11 items-center gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white">
                      <IconMail className="size-5 text-brand-cognac" />
                    </span>
                    <span className="text-inherit opacity-90">Email:</span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        aria-label="Email Ravuka"
                        className="min-h-11 min-w-0 break-all py-2 font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                        href={`mailto:${email}`}
                      >
                        {email}
                      </a>
                      <CopyEmailButton email={email} />
                    </div>
                  </li>
                )}
                {whatsapp && (
                  <li className="flex min-h-11 items-center gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white">
                      <IconWhatsApp className="size-5 text-[#25D366]" />
                    </span>
                    <span className="text-inherit opacity-90">WhatsApp:</span>
                    <a
                      aria-label="Chat with Ravuka on WhatsApp (opens in a new tab)"
                      className="min-h-11 py-2 font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                      href={`https://wa.me/${whatsapp}?text=Hello%20Ravuka%2C%20I%20would%20like%20to%20ask%20about%20your%20services.`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {formatWhatsAppNumber(whatsapp)}
                    </a>
                  </li>
                )}
                {linkedin && (
                  <li className="flex min-h-11 items-center gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white">
                      <IconLinkedIn className="size-5 text-[#0A66C2]" />
                    </span>
                    <span className="text-inherit opacity-90">LinkedIn:</span>
                    <a
                      aria-label="Ravuka on LinkedIn (opens in a new tab)"
                      className="min-h-11 py-2 font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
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
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white">
                      <IconInstagram className="size-5 text-[#E4405F]" />
                    </span>
                    <span className="text-inherit opacity-90">Instagram:</span>
                    <a
                      aria-label="Ravuka on Instagram (opens in a new tab)"
                      className="min-h-11 py-2 font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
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
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white">
                      <IconFacebook className="size-5 text-[#1877F2]" />
                    </span>
                    <span className="text-inherit opacity-90">Facebook:</span>
                    <a
                      aria-label="Ravuka on Facebook (opens in a new tab)"
                      className="min-h-11 py-2 font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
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
            <Card as="article" tone="neutral">
              <h2 className="font-display text-xl font-bold text-inherit">
                Request a quotation
              </h2>
              <p className="mt-3 text-inherit opacity-90">
                To help us respond quickly, include:
              </p>
              <ul className="mt-5 space-y-2">
                {[
                  "The type of project (website, online store, custom software, AI or automation)",
                  "What you want to achieve",
                  "Your preferred timeline",
                ].map((item) => (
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
              <QuoteForm />
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
