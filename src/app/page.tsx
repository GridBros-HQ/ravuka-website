import AtAGlance from "@/components/sections/AtAGlance";
import Hero from "@/components/sections/Hero";
import HomeBackdrop from "@/components/sections/HomeBackdrop";
import ServiceHighlights from "@/components/sections/ServiceHighlights";
import { team } from "@/content/team";
import { siteUrl } from "@/lib/site-url";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GridBroz Technologies",
    url: siteUrl,
    slogan: "Build Beyond Boundaries.",
    founder: team.map((member) => ({ "@type": "Person", name: member.name })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* TODO: add logo, contact point and social profiles when confirmed */}
      <HomeBackdrop />
      <Hero />
      <ServiceHighlights />
      <AtAGlance />
    </>
  );
}
