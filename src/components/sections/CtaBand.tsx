import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-brand-pink to-brand-orange text-brand-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10 [background-image:repeating-linear-gradient(135deg,var(--color-brand-navy)_0,var(--color-brand-navy)_2px,transparent_2px,transparent_14px)]"
      />
      <Container className="relative flex flex-col gap-6 py-12 sm:py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mt-3 max-w-xl text-lg font-medium">
            Request a quotation for a website, online store, custom software or automation project.
          </p>
        </div>
        <Button variant="dark" size="lg" href="/contact" className="shrink-0">
          Request a quotation
        </Button>
      </Container>
      {/* TODO: add email and WhatsApp options when contact details are confirmed */}
    </section>
  );
}
