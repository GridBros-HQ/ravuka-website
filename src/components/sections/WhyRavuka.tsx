import Container from "@/components/layout/Container";
import { cn } from "@/lib/cn";
import { getCardTone } from "@/lib/card-tones";
import { glassBase } from "@/lib/glass";

const reasons = [
  {
    title: "Built around real needs",
    description: "We start with your business problem, not with a template.",
    tone: 0,
  },
  {
    title: "Modern, maintainable software",
    description:
      "Clean code and current tools that are easier to maintain and extend.",
    tone: 1,
  },
  {
    title: "User-focused design",
    description:
      "Interfaces that are clear, accessible and comfortable to use.",
    tone: 2,
  },
  {
    title: "Clear communication",
    description:
      "Plain language and regular updates throughout the project.",
    tone: 1,
  },
  {
    title: "Scalable architecture",
    description: "Technical foundations that can grow with your business.",
    tone: 2,
  },
  {
    title: "Long-term support",
    description:
      "Help with hosting, maintenance and improvements after launch.",
    tone: 0,
  },
];

function CheckCircleIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.25 2.25L15.5 9.5" />
    </svg>
  );
}

export default function WhyRavuka() {
  return (
    <section
      id="why-ravuka"
      className="relative scroll-mt-[var(--header-h)] border-t border-brand-green/10 py-16 sm:py-24"
    >
      <Container>
        <h2 className="text-center font-display text-3xl font-bold text-brand-green">
          Why Ravuka
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 bg-brand-cognac" />
        <p className="mx-auto mt-3 max-w-2xl text-center text-brand-ink/80">
          How we approach every project.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const tone = getCardTone(reason.tone);

            return (
              <article
                key={reason.title}
                className={cn(
                  "flex h-full flex-col rounded-2xl p-6",
                  glassBase,
                  tone.background,
                  tone.border,
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl border border-current/30 bg-current/15",
                    tone.accent,
                  )}
                >
                  <CheckCircleIcon />
                </span>
                <h3
                  className={cn(
                    "mt-4 font-display text-lg font-bold",
                    tone.heading,
                  )}
                >
                  {reason.title}
                </h3>
                <p className={cn("mt-2 text-sm", tone.body)}>
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
