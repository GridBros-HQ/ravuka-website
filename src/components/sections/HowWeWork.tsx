import Container from "@/components/layout/Container";
import { cn } from "@/lib/cn";
import { getCardTone } from "@/lib/card-tones";
import { glassBase } from "@/lib/glass";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understanding your requirements and objectives.",
  },
  {
    number: "02",
    title: "Planning",
    description: "Defining the technical approach and project scope.",
  },
  {
    number: "03",
    title: "Design",
    description: "Creating intuitive and accessible user experiences.",
  },
  {
    number: "04",
    title: "Development",
    description: "Building, testing and refining the solution.",
  },
  {
    number: "05",
    title: "Deployment and Support",
    description:
      "Launching the solution and providing ongoing technical assistance.",
  },
];

export default function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="relative scroll-mt-[var(--header-h)] border-t border-brand-green/10 bg-brand-sand/50 py-16 sm:py-24"
    >
      <Container>
        <h2 className="text-center font-display text-3xl font-bold text-brand-green">
          How we work
        </h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 bg-brand-cognac" />
        <p className="mx-auto mt-3 max-w-2xl text-center text-brand-ink/80">
          A clear process from first conversation to launch and beyond.
        </p>
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => {
            const tone = getCardTone(index);

            return (
              <li
                key={step.number}
                className={cn(
                  "flex h-full flex-col rounded-2xl p-5",
                  glassBase,
                  tone.background,
                  tone.border,
                  tone.body,
                )}
              >
                <span className={cn("font-display text-3xl font-extrabold", tone.accent)}>
                  {step.number}
                </span>
                <h3 className={cn("mt-3 font-display text-lg font-bold", tone.heading)}>
                  {step.title}
                </h3>
                <p className={cn("mt-2 text-sm", tone.body)}>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
