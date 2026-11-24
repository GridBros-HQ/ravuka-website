import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <section className="relative -mt-[var(--header-h)] flex min-h-svh items-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/70 to-transparent max-sm:from-brand-navy/90 max-sm:via-brand-navy/75 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
      />
      <Container className="relative pt-[calc(var(--header-h)+2rem)] pb-20">
        <div className="max-w-2xl">
          <Badge>Software products &amp; services</Badge>
          <h1 className="mt-6 font-display text-4xl font-extrabold italic leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Smart Software. <span className="text-brand-pink">Powerful Possibilities.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            We build innovative software products and digital solutions that help businesses
            simplify operations, improve efficiency and grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" href="/products">
              Explore Products
            </Button>
            <Button size="lg" variant="secondary" href="/services">
              Our Services
            </Button>
          </div>
          {/* TODO: routes /products and /services are built in later tasks */}
        </div>
      </Container>
      <a
        href="#highlights"
        aria-label="Scroll to the services overview"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-widest text-white/80"
      >
        Scroll
        <svg
          aria-hidden="true"
          className="size-4 motion-safe:animate-bounce"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
