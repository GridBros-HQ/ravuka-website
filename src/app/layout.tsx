import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, Lora } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import OfflineBanner from "@/components/layout/OfflineBanner";
import CtaBandGate from "@/components/sections/CtaBandGate";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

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
    default: "Ravuka Technologies | Build Beyond Boundaries",
    template: "%s | Ravuka Technologies",
  },
  description:
    "Ravuka Technologies builds software products and custom technology solutions for businesses. Build Beyond Boundaries.",
  openGraph: {
    type: "website",
    siteName: "Ravuka Technologies",
    locale: "en_KE",
    title: "Ravuka Technologies | Build Beyond Boundaries",
    description:
      "Ravuka Technologies builds software products and custom technology solutions for businesses. Build Beyond Boundaries.",
  },
  twitter: { card: "summary_large_image" },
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
