import Container from "@/components/layout/Container";
import { faqs } from "@/content/faqs";

export default function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="py-16 sm:py-20">
      <Container>
        <h2
          className="mb-8 font-display text-3xl font-bold text-brand-green"
          id="faq-heading"
        >
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              className="rounded-2xl border border-brand-ink/15 bg-brand-cream p-5 text-brand-ink open:border-brand-green/40 sm:p-6"
              key={faq.question}
            >
              <summary className="cursor-pointer font-display text-lg font-bold text-brand-green marker:text-brand-cognac focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green">
                {faq.question}
              </summary>
              <p className="mt-4 leading-relaxed text-brand-ink/80">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
