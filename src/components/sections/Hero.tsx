import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";
import CitySkyline from "@/components/ui/CitySkyline";
import PalmSilhouette from "@/components/ui/PalmSilhouette";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-brand-navy via-brand-purple/40 to-brand-pink/40" />
        <div className="absolute inset-0 bg-radial-[at_70%_88%] from-brand-orange/60 to-transparent" />
        <div className="absolute bottom-[12%] right-[12%] size-80 rounded-full bg-brand-pink/30 blur-3xl max-lg:blur-2xl sm:size-[30rem] lg:size-[36rem]" />
        <div className="absolute bottom-[15%] right-[18%] size-64 rounded-full bg-linear-to-b from-brand-yellow via-brand-orange to-brand-pink md:animate-sun-pulse motion-reduce:animate-none will-change-transform sm:size-[26rem] lg:size-[34rem] [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <CitySkyline className="absolute inset-x-0 bottom-0 h-[45%] w-full" />
        <PalmSilhouette className="absolute bottom-0 right-[2%] h-[72%] w-auto text-brand-navy" />
        <PalmSilhouette className="absolute bottom-0 right-[24%] hidden h-[48%] w-auto text-brand-navy lg:block" />
        <div className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/90 to-brand-navy/50 sm:via-brand-navy/70 sm:to-transparent" />
        {/* TODO: replace or enrich with real product imagery when available */}
      </div>
      <Container className="relative py-16 pb-28 sm:py-24 sm:pb-36 lg:py-28 lg:pb-36">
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
