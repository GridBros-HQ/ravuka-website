import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <Card className="mx-auto max-w-xl p-8 text-center sm:p-12">
        <Badge>Coming Soon</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-charcoal sm:text-4xl">
          GridBroz Technologies
        </h1>
        <p className="mt-2 text-base font-medium text-brand-emerald-dark">Build Beyond Boundaries.</p>
        <p className="mt-4 text-sm text-brand-charcoal/70">
          Our website is currently under development. Stay tuned for updates.
        </p>
      </Card>
    </div>
  );
}
