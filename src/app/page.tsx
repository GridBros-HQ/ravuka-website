export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <div className="max-w-xl rounded-2xl border border-brand-charcoal/10 bg-brand-white p-8 shadow-sm sm:p-12">
        <span className="inline-block rounded-full bg-brand-mint/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-emerald">
          Coming Soon
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-charcoal sm:text-4xl">
          GridBroz Technologies
        </h1>
        <p className="mt-2 text-base font-medium text-brand-emerald">Build Beyond Boundaries.</p>
        <p className="mt-4 text-sm text-brand-charcoal/70">
          Our website is currently under development. Stay tuned for updates.
        </p>
      </div>
    </main>
  );
}
