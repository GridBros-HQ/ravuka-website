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
          <Card tone="neutral" className="mx-auto max-w-3xl p-6 sm:p-10">
            <p className="text-sm text-inherit opacity-90">
              Last updated: {legalLastUpdated}
            </p>
            {sections.map((section) => (
              <section className="mt-8 first:mt-6" key={section.heading}>
                <h2 className="font-display text-xl font-bold text-inherit">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    className="mt-3 leading-7 text-inherit opacity-90"
                    key={paragraph}
                  >
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="mt-3 space-y-2">
                    {section.items.map((item) => (
                      <li
                        className="flex items-start gap-3 text-inherit opacity-90"
                        key={item}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-2 shrink-0 rounded-full bg-current/60"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <section className="mt-8">
              <h2 className="font-display text-xl font-bold text-inherit">
                Contact us
              </h2>
              <p className="mt-3 leading-7 text-inherit opacity-90">
                To ask a question about this page, use the{" "}
                <Link
                  className="font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                  href="/contact"
                >
                  Contact page
                </Link>
              </p>
              {siteConfig.contact.email && (
                <p className="mt-3 leading-7 text-inherit opacity-90">
                  Email:{" "}
                  <a
                    className="font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    href={`mailto:${siteConfig.contact.email}`}
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              )}
              {siteConfig.contact.whatsapp && (
                <p className="mt-3 leading-7 text-inherit opacity-90">
                  WhatsApp:{" "}
                  <a
                    className="font-semibold text-inherit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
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
