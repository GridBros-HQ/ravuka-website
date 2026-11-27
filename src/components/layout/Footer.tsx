import Link from "next/link";
import { GridBrozLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Container from "./Container";
import PalmSilhouette from "@/components/ui/PalmSilhouette";
import {
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconWhatsApp,
} from "@/components/ui/SocialIcons";
import { siteConfig } from "@/content/site";

export default function Footer() {
  const { email, whatsapp } = siteConfig.contact;
  const { linkedin, instagram, facebook } = siteConfig.social;
  const socialLinks = [
    email
      ? {
          href: `mailto:${email}`,
          label: "Email GridBroz",
          Icon: IconMail,
          color: "text-brand-pink",
        }
      : null,
    whatsapp
      ? {
          href: `https://wa.me/${whatsapp}?text=Hello%20GridBroz%2C%20I%20would%20like%20to%20ask%20about%20your%20services.`,
          label: "Chat with GridBroz on WhatsApp (opens in a new tab)",
          Icon: IconWhatsApp,
          color: "text-[#25D366]",
          external: true,
        }
      : null,
    linkedin
      ? {
          href: linkedin,
          label: "GridBroz on LinkedIn (opens in a new tab)",
          Icon: IconLinkedIn,
          color: "text-[#0A66C2]",
          external: true,
        }
      : null,
    instagram
      ? {
          href: instagram,
          label: "GridBroz on Instagram (opens in a new tab)",
          Icon: IconInstagram,
          color: "text-[#E4405F]",
          external: true,
        }
      : null,
    facebook
      ? {
          href: facebook,
          label: "GridBroz on Facebook (opens in a new tab)",
          Icon: IconFacebook,
          color: "text-[#1877F2]",
          external: true,
        }
      : null,
  ].filter((link) => link !== null);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-linear-to-t from-brand-purple/40 via-brand-navy/70 to-brand-navy/60 text-white md:backdrop-blur-md">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <PalmSilhouette className="absolute bottom-0 right-4 h-full w-auto text-brand-purple/30" />
        <PalmSilhouette className="absolute bottom-0 right-44 hidden h-3/4 w-auto text-brand-purple/20 md:block" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-brand-gradient" />
      <Container className="relative py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <GridBrozLogo variant="horizontal" theme="dark" size="md" showTagline />
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((link) => (
                <a
                  aria-label={link.label}
                  className="flex size-11 items-center justify-center rounded-full bg-white motion-safe:transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                  href={link.href}
                  key={link.label}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  target={link.external ? "_blank" : undefined}
                >
                  <link.Icon className={`size-5 ${link.color}`} />
                </a>
              ))}
            </div>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-4 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GridBroz Technologies</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <Link
                  className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                  href="/privacy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                  href="/terms"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                  href="/cookies"
                >
                  Cookies
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
