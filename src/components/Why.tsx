import Link from "next/link";
import { companyProfile } from "@/content/company";
import { projectsInSector } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { why } from "@/content/site";
import { Lines, Reveal } from "./Reveal";

// Home page: why a client should call, then the kinds of project covered.
export default function Why() {
  return (
    <section aria-labelledby="why-title" className="bg-cream text-slate">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <h2
          id="why-title"
          className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em]"
        >
          <Lines lines={why.title} />
        </h2>
        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-3">
          {why.reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <div className="border-t-2 border-slate pt-5">
                <h3 className="text-2xl font-bold tracking-tight">{r.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate/80">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="flex h-13 items-center bg-slate px-7 font-semibold text-cream transition-colors duration-300 hover:bg-ink"
          >
            Talk to an engineer
          </Link>
          <a
            href={companyProfile}
            download
            className="flex h-13 items-center border border-slate/40 px-7 font-semibold transition-colors duration-300 hover:bg-slate hover:text-cream"
          >
            Download brochure
          </a>
        </div>

        <h2 className="mt-24 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em] md:mt-32">
          What we work on.
        </h2>
        <ul aria-label="Project categories" className="mt-10 border-t border-slate/20">
          {sectors.map((s) => (
            <li key={s.slug} className="grid gap-2 border-b border-slate/20 py-5 md:grid-cols-12 md:items-baseline md:gap-10">
              <h3 className="text-xl font-bold tracking-tight md:col-span-4 md:text-2xl">
                {projectsInSector(s.slug).length > 0 ? (
                  <Link href={`/projects#${s.slug}`} className="link-underline">
                    {s.name}
                  </Link>
                ) : (
                  s.name
                )}
              </h3>
              <p className="leading-relaxed text-slate/75 md:col-span-8 md:text-lg">{s.covers}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
