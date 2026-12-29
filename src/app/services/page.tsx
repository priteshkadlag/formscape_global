import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Optimisation from "@/components/Optimisation";
import PageIntro from "@/components/PageIntro";
import { methodology } from "@/content/company";
import { services } from "@/content/services";

export const metadata: Metadata = pageMeta({
  title: "Structural Engineering Services",
  description:
    "Structural design, RCC and steel structures, composite and liquid retaining structures, machine foundations, proof checking, value engineering and drawings.",
  path: "/services",
  image: "/images/services/steel-structures.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Bespoke services"
        title="From concept to construction documents."
        body="Design, detailing, independent checking and value engineering for residential, commercial, hospitality and industrial structures, to Indian design standards."
        crumbs={[{ label: "Services", href: "/services" }]}
      />

      <Optimisation compact />

      <section className="bg-cream text-slate">
        <ul className="mx-auto grid max-w-[1600px] gap-px bg-slate/15 px-0 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug} className="bg-cream">
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col p-6 md:p-10">
                <div className="relative mb-8 aspect-[16/10] overflow-hidden bg-navy">
                  {s.image ? (
                    <Image
                      src={s.image}
                      alt={s.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="blueprint absolute inset-0 flex items-end p-5">
                      <span className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60">
                        {s.code ?? "Formscape Global"}
                      </span>
                    </div>
                  )}
                </div>
                <span className="font-mono text-xs text-slate/50">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{s.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-slate/75">{s.summary}</p>
                <span className="mt-6 font-semibold">
                  <span className="link-underline">Learn more</span> →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">How we work</p>
            <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
              A design methodology you can check.
            </h2>
            <Link href="/methodology" className="link-underline mt-8 inline-block font-semibold">
              Read our design methodology →
            </Link>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {methodology.steps.slice(0, 4).map((step, i) => (
              <li key={step.title} className="border-t border-lime pt-5">
                <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-cream/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq />
      <CtaBand cta="Request a consultation" />
    </>
  );
}
