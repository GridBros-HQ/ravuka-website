import FeaturedProduct from "@/components/sections/FeaturedProduct";
import Hero from "@/components/sections/Hero";
import HowWeWork from "@/components/sections/HowWeWork";
import ServiceHighlights from "@/components/sections/ServiceHighlights";
import StatsStrip from "@/components/sections/StatsStrip";
import WhyGridBroz from "@/components/sections/WhyGridBroz";
import { siteConfig } from "@/content/site";
import { team } from "@/content/team";
import { siteUrl } from "@/lib/site-url";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GridBroz Technologies",
    url: siteUrl,
    slogan: "Build Beyond Boundaries.",
    email: siteConfig.contact.email,
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.instagram,
      siteConfig.social.facebook,
    ],
    founder: team.map((member) => ({ "@type": "Person", name: member.name })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="theme-cream bg-brand-cream text-brand-ink">
        <Hero />
        <StatsStrip />
        <ServiceHighlights />
        <FeaturedProduct />
        <HowWeWork />
        <WhyGridBroz />
      </div>
    </>
  );
}
