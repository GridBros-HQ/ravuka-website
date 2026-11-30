import Container from "@/components/layout/Container";
import { cn } from "@/lib/cn";
import { glassBase, glassToneOrder, glassTones } from "@/lib/glass";

const reasons = [
  {
    title: "Built around real needs",
    description: "We start with your business problem, not with a template.",
  },
  {
    title: "Modern, maintainable software",
    description:
      "Clean code and current tools that are easier to maintain and extend.",
  },
  {
    title: "User-focused design",
    description:
      "Interfaces that are clear, accessible and comfortable to use.",
  },
  {
    title: "Clear communication",
    description:
      "Plain language and regular updates throughout the project.",
  },
  {
    title: "Scalable architecture",
    description: "Technical foundations that can grow with your business.",
  },
  {
    title: "Long-term support",
    description:
      "Help with hosting, maintenance and improvements after launch.",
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

export default function WhyGridBroz() {
  return (
    <section
      id="why-gridbroz"
      className="relative scroll-mt-[var(--header-h)] border-t border-brand-green/10 py-16 sm:py-24"
    >
      <Container>
        <h2 className="text-center font-display text-3xl font-bold text-brand-green">
          Why GridBroz
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 bg-brand-cognac" />
        <p className="mx-auto mt-3 max-w-2xl text-center text-brand-ink/80">
          How we approach every project.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <article
              key={reason.title}
              className={cn(
                "flex h-full flex-col rounded-2xl p-6",
                glassBase,
                glassTones[glassToneOrder[index % glassToneOrder.length]],
              )}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-current/30 bg-current/15 text-inherit">
                <CheckCircleIcon />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-inherit">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm text-inherit opacity-90">{reason.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
