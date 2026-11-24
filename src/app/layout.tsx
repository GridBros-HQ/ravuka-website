import type { Metadata, Viewport } from "next";
import { Inter, Oxanium } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import OfflineBanner from "@/components/layout/OfflineBanner";
import CtaBandGate from "@/components/sections/CtaBandGate";
import SiteBackdrop from "@/components/sections/SiteBackdrop";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oxanium = Oxanium({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-oxanium",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GridBroz Technologies | Build Beyond Boundaries",
    template: "%s | GridBroz Technologies",
  },
  description:
    "GridBroz Technologies builds software products and custom technology solutions for businesses. Build Beyond Boundaries.",
  openGraph: {
    type: "website",
    siteName: "GridBroz Technologies",
    locale: "en_KE",
    title: "GridBroz Technologies | Build Beyond Boundaries",
    description:
      "GridBroz Technologies builds software products and custom technology solutions for businesses. Build Beyond Boundaries.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#090b20" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oxanium.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('gb-intro')==='1')document.documentElement.dataset.intro='seen'}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-brand-navy text-brand-white antialiased">
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-brand-yellow focus:px-4 focus:py-2 focus:text-brand-navy"
          href="#main-content"
        >
          Skip to main content
        </a>
        <SiteBackdrop />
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
