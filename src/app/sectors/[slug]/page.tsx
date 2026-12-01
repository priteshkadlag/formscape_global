import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import { projectCover, projectsInSector } from "@/content/projects";
import { getSector, sectors } from "@/content/sectors";
import { services } from "@/content/services";

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sectors/[slug]">): Promise<Metadata> {
  const sector = getSector((await params).slug);
  if (!sector) return {};
  const cover = [...projectsInSector(sector.slug)].sort((a, b) => b.photos - a.photos)[0];
  return pageMeta({
    title: sector.name,
    description: `${sector.name} structural engineering in Goa. ${sector.intro}`,
    path: `/sectors/${sector.slug}`,
    image: cover ? projectCover(cover) : undefined,
  });
}

export default async function SectorPage({ params }: PageProps<"/sectors/[slug]">) {
  const sector = getSector((await params).slug);
  if (!sector) notFound();

  const list = [...projectsInSector(sector.slug)].sort((a, b) => b.photos - a.photos);
  const related = services.filter((s) => sector.services.includes(s.slug));

  return (
    <>
      <PageIntro
        eyebrow={sector.name}
        title={sector.headline}
        body={sector.intro}
        crumbs={[
          { label: "Sectors", href: "/sectors" },
          { label: sector.name, href: `/sectors/${sector.slug}` },
        ]}
        image={list[0] ? projectCover(list[0]) : undefined}
      >
        <Link
          href="/contact"
          className="mt-10 inline-flex h-13 items-center bg-lime px-7 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
        >
          {sector.cta}
        </Link>
      </PageIntro>

      <section className="bg-cream text-slate">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-slate/60">What we design</h2>
            <ul className="mt-5 divide-y divide-slate/15 border-y border-slate/15">
              {sector.design.map((item) => (
                <li key={item} className="flex gap-3 py-3">
                  <span aria-hidden="true" className="mt-2 h-2 w-3 shrink-0 -skew-y-[26deg] bg-lime" />
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="mt-12 font-mono text-xs uppercase tracking-[0.25em] text-slate/60">Services</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="link-underline font-semibold">
                    {s.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em]">
              What matters to you, and how we answer it.
            </h2>
            <dl className="mt-10 grid gap-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {sector.concerns.map((c) => (
                <div key={c.title} className="border-t-2 border-slate pt-5">
                  <dt className="text-xl font-bold">{c.title}</dt>
                  <dd className="mt-3 leading-relaxed text-slate/75">{c.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {list.length > 0 && (
        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em]">
              {sector.short} projects
            </h2>
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand cta={sector.cta} />
    </>
  );
}
