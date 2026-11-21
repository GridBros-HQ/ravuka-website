import Badge from "@/components/ui/Badge";
import Container from "@/components/layout/Container";
import { cn } from "@/lib/cn";

type PageHeaderProps = {
  title: string;
  intro: string;
  badge?: string;
};

export default function PageHeader({ title, intro, badge }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-brand-purple/25 to-transparent"
      />
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          {badge && <Badge>{badge}</Badge>}
          <h1
            className={cn(
              "font-display text-4xl font-extrabold text-white sm:text-5xl",
              badge && "mt-4",
            )}
          >
            {title}
          </h1>
          <p className="mt-4 text-lg text-white/80">{intro}</p>
        </div>
      </Container>
    </section>
  );
}
