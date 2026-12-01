import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta({
    title: `${service.title} in Goa`,
    description: `${service.summary} Structural engineers in Porvorim, Goa.`,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const serviceSectors = sectors.filter((s) => service.sectors.includes(s.slug));
  const examples = projects
    .filter((p) => p.photos > 1 && p.sectors.some((s) => service.sectors.includes(s)))
    .sort((a, b) => b.photos - a.photos)
    .slice(0, 3);
  const others = services.filter((s) => s.slug !== service.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: "Structural engineering",
    areaServed: "India",
    provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
  };

  return (
    <>
      <PageIntro
        eyebrow={service.code ? `Service · Designed to ${service.code}` : "Service"}
        title={service.title}
        body={service.summary}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      />

      <section className="bg-cream text-slate">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-7">
            {service.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
            {service.image && (
              <div className="relative mt-12! aspect-[16/10] overflow-hidden">
                <Image src={service.image} alt={service.imageAlt ?? ""} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              </div>
            )}
          </div>
          <aside className="space-y-12 lg:col-span-4 lg:col-start-9">
            {[service.scope, service.systems].filter(Boolean).map((list) => (
              <div key={list!.heading}>
                <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-slate/60">{list!.heading}</h2>
                <ul className="mt-5 divide-y divide-slate/15 border-y border-slate/15">
                  {list!.items.map((item) => (
                    <li key={item} className="flex gap-3 py-3">
                      <span aria-hidden="true" className="mt-2 h-2 w-3 shrink-0 -skew-y-[26deg] bg-lime" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {service.code && (
              <p className="border-l-4 border-lime pl-4">
                Design services are offered as per <strong>{service.code}</strong>.
              </p>
            )}
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-slate/60">Sectors</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceSectors.map((s) => (
                  <Link key={s.slug} href={`/sectors/${s.slug}`} className="border border-slate/25 px-3 py-2 text-sm font-semibold hover:border-slate">
                    {s.short}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {examples.length > 0 && (
        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em]">Related work</h2>
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {examples.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-slate/60">Other services</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-underline text-lg font-semibold">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand cta="Request a consultation" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
