"use client";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-brand-sand/60 to-transparent"
      />
      <Container className="text-center">
        <h1 className="font-display text-4xl font-extrabold text-brand-green sm:text-5xl">
          Something went wrong
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-brand-ink/80">
          An unexpected problem stopped this page from loading. You can try
          again or return home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <Button variant="outlineGreen" href="/">
            Go to the home page
          </Button>
        </div>
      </Container>
    </section>
  );
}
