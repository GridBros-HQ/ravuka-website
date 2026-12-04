import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, Lora } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import OfflineBanner from "@/components/layout/OfflineBanner";
import CtaBandGate from "@/components/sections/CtaBandGate";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const siteDescription =
  "Ravuka Technologies in Kenya builds websites, online stores, custom software, mobile apps, AI tools and dashboards, with design, hosting, support and marketing.";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal"],
  variable: "--font-lora",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Ravuka Technologies | Software Development and Digital Solutions in Kenya",
    template: "%s | Ravuka Technologies",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Ravuka Technologies",
    locale: "en_KE",
    url: siteUrl,
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteConfig.name,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/ravuka-logo-dark.svg`,
      },
      email: siteConfig.contact.email,
      description: siteDescription,
      areaServed: "Kenya",
      knowsAbout: services.map((service) => service.title),
      sameAs: [
        siteConfig.social.linkedin,
        siteConfig.social.instagram,
        siteConfig.social.facebook,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteConfig.name,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export const viewport: Viewport = { themeColor: "#0a2b20" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${barlow.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-brand-cream text-brand-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-brand-yellow focus:px-4 focus:py-2 focus:text-brand-navy"
          href="#main-content"
        >
          Skip to main content
        </a>
        <OfflineBanner />
        <Header />
        <main className="flex-1" id="main-content">
          {children}
        </main>
        <CtaBandGate />
        <Footer />
      </body>
    </html>
  );
}
