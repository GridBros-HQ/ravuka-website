import type { Metadata } from "next";

import LegalDocument from "@/components/sections/LegalDocument";
import { termsIntro, termsSections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply to your use of the GridBroz Technologies website.",
};

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Use"
      intro={termsIntro}
      sections={termsSections}
    />
  );
}
