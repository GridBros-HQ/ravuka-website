import Image from "next/image";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";
import CitySkyline from "@/components/ui/CitySkyline";
import PalmSilhouette from "@/components/ui/PalmSilhouette";
import HeroParallax from "./HeroParallax";

export default function Hero() {
  return (
    <section className="relative -mt-[var(--header-h)] isolate overflow-hidden">
      <HeroParallax className="pointer-events-none absolute inset-0 -z-10">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-linear-to-b from-brand-navy via-brand-purple/40 to-brand-pink/40" />
          <div className="absolute inset-0 bg-radial-[at_70%_88%] from-brand-orange/60 to-transparent" />
          <div className="absolute bottom-[12%] right-[12%] size-80 rounded-full bg-brand-pink/30 blur-3xl max-lg:blur-2xl sm:size-[30rem] lg:size-[36rem]" />
          <div className="absolute bottom-[15%] right-[18%] size-64 rounded-full bg-linear-to-b from-brand-yellow via-brand-orange to-brand-pink md:animate-sun-pulse motion-reduce:animate-none will-change-transform sm:size-[26rem] lg:size-[34rem] [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
          <CitySkyline className="absolute inset-x-0 bottom-0 h-[45%] w-full" />
          <PalmSilhouette className="absolute bottom-0 right-[2%] h-[72%] w-auto origin-bottom text-brand-navy motion-safe:animate-sway" />
          <PalmSilhouette className="absolute bottom-0 right-[24%] hidden h-[48%] w-auto origin-bottom text-brand-navy motion-safe:animate-sway lg:block" />
          <div className="absolute inset-0 [transform:translate3d(calc(var(--px,0)*-14px),calc(var(--py,0)*-8px),0)] transition-transform duration-300 ease-out">
            <div className="absolute -inset-[4%]">
              <Image
                src="/images/hero-city.webp"
                alt=""
                fill
                priority
                sizes="100vw"
                quality={75}
                className="object-cover object-[68%_center] motion-safe:animate-ken-burns"
              />
            </div>
          </div>
          <div className="absolute inset-0 hidden overflow-hidden md:block [transform:translate3d(calc(var(--px,0)*-26px),0,0)]">
            <div className="absolute -left-[10%] -top-[10%] size-[40rem] rounded-full bg-radial-[at_center] from-brand-pink/25 to-transparent blur-3xl motion-safe:animate-drift" />
          </div>
          <div className="absolute inset-0 hidden overflow-hidden md:block [transform:translate3d(calc(var(--px,0)*-26px),0,0)]">
            <div className="absolute -bottom-[20%] right-[8%] size-[40rem] rounded-full bg-radial-[at_center] from-brand-orange/25 to-transparent blur-3xl motion-safe:animate-drift" />
          </div>
          <div className="absolute inset-0" aria-hidden="true">
            <span className="absolute left-[48%] top-[67%] size-1 rounded-full bg-brand-yellow motion-safe:animate-twinkle" style={{ animationDelay: "0s", animationDuration: "2.8s" }} />
            <span className="absolute left-[56%] top-[78%] size-1.5 rounded-full bg-brand-cyan motion-safe:animate-twinkle" style={{ animationDelay: "0.7s", animationDuration: "4.1s" }} />
            <span className="absolute left-[63%] top-[62%] size-1 rounded-full bg-brand-pink motion-safe:animate-twinkle" style={{ animationDelay: "1.2s", animationDuration: "3.3s" }} />
            <span className="absolute left-[69%] top-[86%] size-1 rounded-full bg-brand-yellow motion-safe:animate-twinkle" style={{ animationDelay: "1.8s", animationDuration: "4.7s" }} />
            <span className="absolute left-[74%] top-[70%] size-1.5 rounded-full bg-brand-cyan motion-safe:animate-twinkle" style={{ animationDelay: "0.4s", animationDuration: "3.6s" }} />
            <span className="absolute left-[81%] top-[82%] size-1 rounded-full bg-brand-pink motion-safe:animate-twinkle" style={{ animationDelay: "2.1s", animationDuration: "2.6s" }} />
            <span className="absolute left-[88%] top-[64%] size-1 rounded-full bg-brand-yellow motion-safe:animate-twinkle" style={{ animationDelay: "1.5s", animationDuration: "4.4s" }} />
            <span className="absolute left-[94%] top-[76%] size-1.5 rounded-full bg-brand-cyan motion-safe:animate-twinkle" style={{ animationDelay: "2.5s", animationDuration: "3.1s" }} />
            <span className="absolute left-[52%] top-[90%] hidden size-1 rounded-full bg-brand-pink motion-safe:animate-twinkle md:block" style={{ animationDelay: "0.9s", animationDuration: "4.9s" }} />
            <span className="absolute left-[60%] top-[72%] hidden size-1 rounded-full bg-brand-yellow motion-safe:animate-twinkle md:block" style={{ animationDelay: "1.6s", animationDuration: "2.7s" }} />
            <span className="absolute left-[67%] top-[92%] hidden size-1.5 rounded-full bg-brand-cyan motion-safe:animate-twinkle md:block" style={{ animationDelay: "2.3s", animationDuration: "3.9s" }} />
            <span className="absolute left-[78%] top-[59%] hidden size-1 rounded-full bg-brand-pink motion-safe:animate-twinkle md:block" style={{ animationDelay: "0.3s", animationDuration: "4.2s" }} />
            <span className="absolute left-[85%] top-[91%] hidden size-1 rounded-full bg-brand-yellow motion-safe:animate-twinkle md:block" style={{ animationDelay: "1.9s", animationDuration: "3.4s" }} />
            <span className="absolute left-[97%] top-[88%] hidden size-1.5 rounded-full bg-brand-cyan motion-safe:animate-twinkle md:block" style={{ animationDelay: "2.7s", animationDuration: "4.6s" }} />
          </div>
          <div className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/90 to-brand-navy/50 sm:via-brand-navy/70 sm:to-transparent" />
          <div className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-brand-navy/70 to-transparent" />
        </div>
      </HeroParallax>
      <Container className="relative pt-[var(--header-h)] pb-28 sm:pb-36 lg:pb-36">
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
