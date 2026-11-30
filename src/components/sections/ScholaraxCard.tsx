import Image from "next/image";
import Link from "next/link";
import { scholaraxFeatures, scholaraxUrl } from "@/content/scholarax";

export default function ScholaraxCard() {
  return (
    <article className="on-dark overflow-hidden rounded-2xl bg-scholarax-charcoal text-white shadow-xl">
      <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:p-14">
        <div>
          <Image
            src="/brand/scholarax-logo-dark.svg"
            alt="Scholarax"
            width={240}
            height={74}
            className="h-12 w-auto"
          />
          <span className="mt-6 inline-block rounded-full border border-scholarax-red-on-dark px-3 py-1 text-xs font-bold uppercase tracking-wide text-scholarax-red-on-dark">
            Live
          </span>
          <p className="mt-6 font-scholarax text-xl font-semibold">
            School management system for Kenyan schools
          </p>
          <h2 className="mt-3 font-scholarax text-4xl font-bold leading-tight sm:text-5xl">
            Run the school. Not the paperwork.
          </h2>
          <p className="mt-5 max-w-xl text-white/85">
            A school management system built for Kenyan schools, bringing fees, grades and daily
            school records into one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={scholaraxUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Scholarax (opens in a new tab)"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-scholarax-red px-7 font-semibold text-white hover:bg-scholarax-red-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Visit Scholarax
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/40 px-7 font-semibold text-white hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Talk to us about Scholarax
            </Link>
          </div>
          <p className="mt-5 text-sm text-white/75">From KES 80 per student per term.</p>
        </div>
        <div className="rounded-lg bg-white p-6 text-brand-ink sm:p-8">
          <h3 className="font-scholarax text-2xl font-bold text-scholarax-charcoal">
            What Scholarax does
          </h3>
          <ul>
            {scholaraxFeatures.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 border-t border-scholarax-charcoal/10 py-3 first:border-t-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 bg-scholarax-red"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
