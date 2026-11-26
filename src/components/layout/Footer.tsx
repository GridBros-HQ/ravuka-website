import Link from "next/link";
import { GridBrozLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Container from "./Container";
import PalmSilhouette from "@/components/ui/PalmSilhouette";
import { siteConfig } from "@/content/site";

export default function Footer() {
  const { email } = siteConfig.contact;
  const { linkedin } = siteConfig.social;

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
              {email && (
                <li>
                  <a
                    className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                    href={`mailto:${email}`}
                  >
                    Email
                  </a>
                </li>
              )}
              {linkedin && (
                <li>
                  <a
                    className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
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
