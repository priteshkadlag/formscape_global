import Link from "next/link";
import { overview } from "@/content/site";

// Second screen of the home page: the business in plain words, then results
// with figures. Sits on ink so the slanted top of the About section reads.
export default function Overview() {
  return (
    <section aria-labelledby="overview-title" className="bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-5 pb-[calc(5vw+5rem)] pt-20 md:px-10 md:pb-[calc(5vw+7rem)] md:pt-28">
        <h2 id="overview-title" className="sr-only">
          Formscape Global in brief
        </h2>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.24em] text-lime">Who we are</h3>
            <p className="mt-5 text-[clamp(1.5rem,2.5vw,2.4rem)] font-semibold leading-[1.2] tracking-[-0.02em]">
              {overview.who}
            </p>
            <Link href="/about" className="link-underline mt-6 inline-block font-semibold">
              Meet the team →
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {overview.columns.map((c) => (
              <div key={c.title} className="border-t border-cream/25 pt-5">
                <h3 className="text-xl font-bold">{c.title}</h3>
                <ul className="mt-4 space-y-3 leading-snug text-cream/80">
                  {c.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-1.5 h-2 w-3 shrink-0 -skew-y-[26deg] bg-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-6 md:mt-28">
          <h3 className="max-w-3xl text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            Our impact, in figures.
          </h3>
          <Link href="/projects" className="link-underline font-semibold">
            Read the case studies →
          </Link>
        </div>
        <ul className="mt-10 grid gap-px bg-cream/20 sm:grid-cols-2 lg:grid-cols-4">
          {overview.impact.map((r) => (
            <li key={r.value} className="bg-ink">
              <Link href={r.href} className="group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-navy md:p-8">
                <span className="text-[clamp(2.2rem,3.4vw,3.4rem)] font-bold leading-none tracking-[-0.03em] text-lime">
                  {r.value}
                </span>
                <span className="mt-4 text-lg font-semibold leading-snug">{r.what}</span>
                <span className="mt-2 text-sm leading-relaxed text-cream/70">{r.where}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
