import type { Metadata } from "next";

import LegalDocument from "@/components/sections/LegalDocument";
import { privacyIntro, privacySections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How GridBroz Technologies collects and uses personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      intro={privacyIntro}
      sections={privacySections}
    />
  );
}
