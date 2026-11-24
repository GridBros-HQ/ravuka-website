import Link from "next/link";
import { GridBrozLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Container from "./Container";
import PalmSilhouette from "@/components/ui/PalmSilhouette";

export default function Footer() {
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
          </nav>
        </div>
        {/* TODO: contact details */}
        <p className="mt-8 border-t border-white/10 pt-4 text-sm text-white/70">
          © {new Date().getFullYear()} GridBroz Technologies
        </p>
      </Container>
    </footer>
  );
}
