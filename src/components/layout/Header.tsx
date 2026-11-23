import Link from "next/link";
import { GridBrozLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Button from "@/components/ui/Button";
import Container from "./Container";
import MobileNav from "./MobileNav";
import NavLink from "./NavLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-navy/95 shadow-lg shadow-brand-pink/10 max-md:backdrop-blur-none md:backdrop-blur-sm">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-brand-gradient" />
      <Container className="flex items-center justify-between py-4">
        <Link href="/" aria-label="GridBroz Technologies home" className="shrink-0">
          <span className="sm:hidden">
            <GridBrozLogo variant="horizontal" theme="dark" size="sm" />
          </span>
          <span className="hidden sm:inline-flex">
            <GridBrozLogo variant="horizontal" theme="dark" size="md" />
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 decoration-brand-pink decoration-2 underline-offset-8 hover:text-white hover:underline"
            >
              {item.label}
            </NavLink>
          ))}
          <Button href="/contact">Request a quote</Button>
        </nav>
        <MobileNav />
      </Container>
    </header>
  );
}
