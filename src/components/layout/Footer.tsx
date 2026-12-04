import Link from "next/link";
import { RavukaLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Container from "./Container";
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
          label: "Email Ravuka",
          Icon: IconMail,
          color: "text-brand-cognac",
        }
      : null,
    whatsapp
      ? {
          href: `https://wa.me/${whatsapp}?text=Hello%20Ravuka%2C%20I%20would%20like%20to%20ask%20about%20your%20services.`,
          label: "Chat with Ravuka on WhatsApp (opens in a new tab)",
          Icon: IconWhatsApp,
          color: "text-[#25D366]",
          external: true,
        }
      : null,
    linkedin
      ? {
          href: linkedin,
          label: "Ravuka Technologies on LinkedIn (opens in a new tab)",
          Icon: IconLinkedIn,
          color: "text-[#0A66C2]",
          external: true,
        }
      : null,
    instagram
      ? {
          href: instagram,
          label: "Ravuka Technologies on Instagram (opens in a new tab)",
          Icon: IconInstagram,
          color: "text-[#E4405F]",
          external: true,
        }
      : null,
    facebook
      ? {
          href: facebook,
          label: "Ravuka Technologies on Facebook (opens in a new tab)",
          Icon: IconFacebook,
          color: "text-[#1877F2]",
          external: true,
        }
      : null,
  ].filter((link) => link !== null);

  return (
    <footer className="relative border-t border-white/10 bg-brand-green-deep text-white">
      <Container className="relative py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <RavukaLogo variant="dark" size="md" />
            <p className="mt-3 text-sm italic text-brand-cognac-light">
              Build Beyond Boundaries.
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 sm:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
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
            </nav>
            <div className="flex justify-start gap-3 sm:justify-end">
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
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-4 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ravuka Technologies</p>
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
