import Link from "next/link";

import Container from "@/components/layout/Container";
import { siteConfig } from "@/content/site";
import {
  legalLastUpdated,
  type LegalSection,
} from "@/content/legal";
import Card from "@/components/ui/Card";
import PageHeader from "./PageHeader";

type LegalDocumentProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalDocument({
  title,
  intro,
  sections,
}: LegalDocumentProps) {
  const whatsappDigits = siteConfig.contact.whatsapp.replace(/\D/g, "");

  return (
    <>
      <PageHeader title={title} intro={intro} />
      <section className="py-12 sm:py-16">
        <Container>
          <Card className="mx-auto max-w-3xl p-6 sm:p-10">
            <p className="text-sm text-white/80">
              Last updated: {legalLastUpdated}
            </p>
            {sections.map((section) => (
              <section className="mt-8 first:mt-6" key={section.heading}>
                <h2 className="font-display text-xl font-bold text-white">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    className="mt-3 leading-7 text-white/85"
                    key={paragraph}
                  >
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="mt-3 space-y-2">
                    {section.items.map((item) => (
                      <li
                        className="flex items-start gap-3 text-white/90"
                        key={item}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-2 shrink-0 rounded-full bg-brand-cyan"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <section className="mt-8">
              <h2 className="font-display text-xl font-bold text-white">
                Contact us
              </h2>
              <p className="mt-3 leading-7 text-white/85">
                To ask a question about this page, use the{" "}
                <Link
                  className="text-brand-cyan underline underline-offset-4 hover:text-white"
                  href="/contact"
                >
                  Contact page
                </Link>
              </p>
              {siteConfig.contact.email && (
                <p className="mt-3 leading-7 text-white/85">
                  Email:{" "}
                  <a
                    className="text-brand-cyan underline underline-offset-4 hover:text-white"
                    href={`mailto:${siteConfig.contact.email}`}
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              )}
              {siteConfig.contact.whatsapp && (
                <p className="mt-3 leading-7 text-white/85">
                  WhatsApp:{" "}
                  <a
                    className="text-brand-cyan underline underline-offset-4 hover:text-white"
                    href={`https://wa.me/${whatsappDigits}`}
                  >
                    {siteConfig.contact.whatsapp}
                  </a>
                </p>
              )}
            </section>
          </Card>
        </Container>
      </section>
    </>
  );
}
