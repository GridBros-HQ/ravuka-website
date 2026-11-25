import type { Metadata } from "next";

import LegalDocument from "@/components/sections/LegalDocument";
import { cookieIntro, cookieSections } from "@/content/legal";

export const metadata: Metadata = {
  title: "Cookies",
  description: "What the GridBroz Technologies website stores in your browser.",
};

export default function CookiesPage() {
  return (
    <LegalDocument
      title="Cookies"
      intro={cookieIntro}
      sections={cookieSections}
    />
  );
}
