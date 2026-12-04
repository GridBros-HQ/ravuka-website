import type { Metadata } from "next";
import FeaturedProduct from "@/components/sections/FeaturedProduct";
import Hero from "@/components/sections/Hero";
import HowWeWork from "@/components/sections/HowWeWork";
import ServiceHighlights from "@/components/sections/ServiceHighlights";
import StatsStrip from "@/components/sections/StatsStrip";
import WhyRavuka from "@/components/sections/WhyRavuka";

export const metadata: Metadata = {
  title: { absolute: "Ravuka Technologies | Software Development in Kenya" },
  description:
    "Ravuka Technologies builds software products, websites, online stores, custom software, mobile apps, AI tools and dashboards for Kenyan businesses and teams.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div>
      <Hero />
      <StatsStrip />
      <ServiceHighlights />
      <FeaturedProduct />
      <HowWeWork />
      <WhyRavuka />
    </div>
  );
}
