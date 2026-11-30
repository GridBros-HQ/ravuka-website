import Link from "next/link";
import { RavukaLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Button from "@/components/ui/Button";
import Container from "./Container";
import MobileNav from "./MobileNav";
import NavLink from "./NavLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 h-[var(--header-h)] border-b border-white/10 bg-brand-green">
      <Container className="flex h-full items-center justify-between">
        <Link href="/" aria-label="Ravuka Technologies home" className="shrink-0">
          <span className="lg:hidden">
            <RavukaLogo variant="dark" size="sm" />
          </span>
          <span className="hidden lg:inline-flex">
            <RavukaLogo variant="dark" size="md" />
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-cream/90 decoration-brand-cognac-light decoration-2 underline-offset-8 hover:text-white hover:underline"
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
