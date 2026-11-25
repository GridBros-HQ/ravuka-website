import AtAGlance from "@/components/sections/AtAGlance";
import Hero from "@/components/sections/Hero";
import HowWeWork from "@/components/sections/HowWeWork";
import IntroSplash from "@/components/sections/IntroSplash";
import ServiceHighlights from "@/components/sections/ServiceHighlights";
import WhyGridBroz from "@/components/sections/WhyGridBroz";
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
      <IntroSplash />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* TODO: add logo, contact point and social profiles when confirmed */}
      <Hero />
      <ServiceHighlights />
      {/* GridBroz POS section (FeaturedProduct) is hidden until development starts. Re-add <FeaturedProduct /> after <ServiceHighlights /> and change its badge text when the product is real. */}
      <HowWeWork />
      <WhyGridBroz />
      <AtAGlance />
    </>
  );
}
