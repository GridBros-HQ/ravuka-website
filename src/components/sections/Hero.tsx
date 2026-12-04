import Image from "next/image";
import Link from "next/link";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="bg-brand-cream">
      <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-cognac">
            Software products &amp; services
          </p>
          <h1 className="mt-6 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-brand-green">Software Products</span>
            <span className="block text-brand-cognac">&amp; Digital Solutions</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-brand-ink/80">
            We build innovative software products and digital solutions that help businesses
            simplify operations, improve efficiency and grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" href="/products">
              Explore Products
            </Button>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-brand-green px-6 py-3 font-semibold text-brand-green hover:bg-brand-green hover:text-white"
              href="/services"
            >
              Our Services
            </Link>
          </div>
        </div>
        <div className="border border-brand-cognac/50 bg-brand-cream p-3 shadow-xl shadow-brand-green/10">
          <Image
            src="/images/hero-dashboard.webp"
            alt=""
            width={1200}
            height={960}
            priority
            className="h-auto w-full"
            aria-hidden
          />
        </div>
      </Container>
    </section>
  );
}
