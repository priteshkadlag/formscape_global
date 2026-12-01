import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { methodology } from "@/content/company";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Structural Design Methodology",
  description:
    "How Formscape Global designs structures: concept, analysis and design in software, thorough cross-checking, and construction drawings to IS 456, IS 800, IS 3370 and IS 2974.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  const coded = services.filter((s) => s.code);
  return (
    <>
      <PageIntro
        eyebrow="Expertise"
        title="Structural design methodology."
        body={methodology.intro[0]}
        crumbs={[{ label: "Methodology", href: "/methodology" }]}
        image="/images/projects/kia-motors-showroom-verna/04.jpg"
      />

      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <p className="max-w-3xl text-xl leading-relaxed md:text-2xl">{methodology.intro[1]}</p>
          <ol className="mt-16 grid gap-px bg-slate/15 md:grid-cols-5">
            {methodology.steps.map((step, i) => (
              <li key={step.title} className="bg-cream p-6 md:p-8">
                <span className="font-mono text-sm text-slate/50">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">{step.title}</h2>
                <p className="mt-3 leading-relaxed text-slate/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">Design standards</p>
          <h2 className="max-w-3xl text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
            Every structure designed to the relevant Indian Standard.
          </h2>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coded.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group block border-t border-lime pt-5">
                  <span className="font-mono text-3xl font-bold text-lime">{s.code}</span>
                  <h3 className="mt-3 text-xl font-bold">
                    <span className="link-underline">{s.title}</span>
                  </h3>
                  <p className="mt-2 leading-relaxed text-cream/70">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream text-slate">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-2">
          <div className="relative aspect-[1086/768] bg-white">
            <Image
              src="/images/drawings/structural-1.jpg"
              alt="Sample structural steel detail drawing by Formscape Global"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain"
            />
          </div>
          <div>
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">Technical drawings</p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1] tracking-[-0.03em]">
              Drawings a site can build from.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate/75">
              Our detailing unit prepares civil, structural and infrastructure drawings, following either the
              client&apos;s drawing standards and templates or our own standards for each type of structure.
            </p>
            <Link href="/sample-drawings" className="link-underline mt-8 inline-block text-lg font-semibold">
              See sample drawings →
            </Link>
          </div>
        </div>
      </section>

      <CtaBand cta="Request a quote" />
    </>
  );
}
