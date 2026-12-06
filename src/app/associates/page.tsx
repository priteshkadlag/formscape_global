import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { associates as a } from "@/content/associates";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: `Business Associates: ${a.name}`,
  description: a.intro,
  path: "/associates",
  image: a.flagship.image ?? undefined,
  // Hidden from search until the placeholder content is replaced.
  noindex: !a.published,
});

export default function AssociatesPage() {
  const f = a.flagship;
  return (
    <>
      <PageIntro
        eyebrow="Business associates"
        title={a.fullName}
        body={a.intro}
        crumbs={[{ label: "Business associates", href: "/associates" }]}
      >
        {a.website && (
          <a
            href={a.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex h-13 items-center border border-cream/50 px-7 font-semibold transition-colors duration-300 hover:bg-cream hover:text-ink"
          >
            Visit {a.name} →
          </a>
        )}
      </PageIntro>

      {/* Flagship: one large-scale project, shown big. */}
      <section aria-labelledby="flagship" className="bg-ink text-cream">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy md:aspect-[21/9]">
          {f.image ? (
            <Image src={f.image} alt={f.imageAlt} fill sizes="100vw" className="object-cover" />
          ) : (
            <div className="blueprint absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-cream/50">
                [Flagship project photo]
              </span>
            </div>
          )}
        </div>
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">Flagship project</p>
            <h2 id="flagship" className="text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
              {f.name}
            </h2>
            <p className="mt-3 text-lg text-cream/60">{f.location}</p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/80">{f.summary}</p>
          </div>
          <dl className="space-y-5 lg:col-span-4 lg:col-start-9">
            {f.facts.map((x) => (
              <div key={x.label} className="border-t border-cream/15 pt-4">
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-cream/55">{x.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{x.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">Strengths</p>
          <h2 className="max-w-3xl text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
            What {a.name} does best.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {a.strengths.map((s, i) => (
              <div key={`${s.title}-${i}`} className="border-t-2 border-slate pt-5">
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate/75">{s.body}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-24 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1] tracking-[-0.03em]">
            Formscape Global and {a.name}: who does what.
          </h2>
          <div className="mt-10 grid gap-px bg-slate/15 md:grid-cols-2">
            {[
              { title: "Formscape Global", items: a.comparison.formscape },
              { title: a.name, items: a.comparison.associate },
            ].map((col) => (
              <div key={col.title} className="bg-cream py-8 md:px-8 md:first:pl-0">
                <h3 className="text-xl font-bold">{col.title}</h3>
                <ul className="mt-5 divide-y divide-slate/15 border-y border-slate/15">
                  {col.items.map((item, i) => (
                    <li key={`${item}-${i}`} className="flex gap-3 py-3">
                      <span aria-hidden="true" className="mt-2 h-2 w-3 shrink-0 -skew-y-[26deg] bg-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="other-projects" className="bg-navy text-cream">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-20">
          <h2 id="other-projects" className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60">
            Other {a.name} projects
          </h2>
          <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {a.otherProjects.map((p, i) => (
              <li key={`${p.name}-${i}`} className="border-t border-cream/15 pt-4">
                <span className="text-lg font-semibold">{p.name}</span>
                <span className="block text-cream/60">{p.location}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
