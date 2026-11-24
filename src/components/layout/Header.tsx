import Link from "next/link";
import { GridBrozLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Button from "@/components/ui/Button";
import Container from "./Container";
import MobileNav from "./MobileNav";
import NavLink from "./NavLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 h-[var(--header-h)] border-b border-white/15 bg-brand-navy/90 shadow-lg shadow-brand-pink/10 supports-[backdrop-filter]:bg-brand-navy/25 backdrop-blur-xl backdrop-saturate-150">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-brand-gradient" />
      <Container className="flex h-full items-center justify-between">
        <Link href="/" aria-label="GridBroz Technologies home" className="shrink-0">
          <span className="lg:hidden">
            <GridBrozLogo variant="horizontal" theme="dark" size="sm" />
          </span>
          <span className="hidden lg:inline-flex">
            <GridBrozLogo variant="horizontal" theme="dark" size="md" />
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/90 decoration-brand-pink decoration-2 underline-offset-8 hover:text-white hover:underline"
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
