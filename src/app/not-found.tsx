import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-brand-sand/60 to-transparent"
      />
      <Container className="text-center">
        <div className="flex justify-center">
          <Badge variant="pink">404</Badge>
        </div>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-brand-green sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-brand-ink/80">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button variant="outlineGreen" href="/contact">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
