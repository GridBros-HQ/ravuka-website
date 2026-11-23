import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";
import PalmSilhouette from "@/components/ui/PalmSilhouette";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-brand-navy via-brand-purple/30 to-brand-pink/25" />
        <div className="absolute inset-0 bg-radial-[at_70%_85%] from-brand-orange/50 via-brand-pink/20 to-transparent" />
        <div className="absolute bottom-[14%] right-[4%] size-72 rounded-full bg-brand-pink/30 blur-3xl max-lg:blur-2xl sm:size-[26rem] lg:size-[30rem]" />
        <div className="absolute bottom-[18%] right-[8%] size-56 rounded-full bg-linear-to-b from-brand-yellow via-brand-orange to-brand-pink animate-sun-pulse max-md:animate-none motion-reduce:animate-none will-change-transform sm:size-80 lg:size-96 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <PalmSilhouette className="absolute bottom-0 right-[2%] h-[72%] w-auto text-brand-navy" />
        <PalmSilhouette className="absolute bottom-0 right-[24%] hidden h-[48%] w-auto text-brand-navy lg:block" />
        <div className="absolute inset-x-[-20%] bottom-0 h-[38%] origin-top [transform:perspective(500px)_rotateX(60deg)] [background-size:56px_56px] [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-brand-cyan)_55%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-brand-cyan)_55%,transparent)_1px,transparent_1px)] animate-grid-scroll max-md:animate-none motion-reduce:animate-none [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
        <div className="absolute inset-0 bg-brand-navy/70 sm:bg-transparent sm:bg-linear-to-r sm:from-brand-navy sm:via-brand-navy/70 sm:to-transparent" />
        {/* TODO: replace or enrich with real product imagery when available */}
      </div>
      <Container className="relative py-16 sm:py-24 lg:py-28">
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
    </section>
  );
}
