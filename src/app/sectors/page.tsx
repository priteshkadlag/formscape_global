import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { projectCover, projectsInSector } from "@/content/projects";
import { sectors } from "@/content/sectors";

export const metadata: Metadata = {
  title: "Sectors",
  description:
    "Structural engineering for luxury villas, hotels and resorts, industrial plants, commercial and institutional buildings, rehabilitation and warehousing, in Goa and across India.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sectors"
        title="Engineering for the way you build."
        body="Each sector brings its own constraints: architectural intent, production lines, guests on site, an existing structure. Choose yours to see how we approach it and the work we have done."
        crumbs={[{ label: "Sectors", href: "/sectors" }]}
      />
      <section className="bg-cream text-slate">
        <ul className="mx-auto grid max-w-[1600px] gap-6 px-5 py-16 sm:grid-cols-2 md:px-10 md:py-24 lg:grid-cols-3">
          {sectors.map((s) => {
            const list = projectsInSector(s.slug);
            const cover = [...list].sort((a, b) => b.photos - a.photos)[0];
            return (
              <li key={s.slug}>
                <Link href={`/sectors/${s.slug}`} className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-ink p-6 text-cream md:p-8">
                  {cover && (
                    <Image
                      src={projectCover(cover)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-50"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
                  <div className="relative">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-lime">
                      {list.length} project{list.length === 1 ? "" : "s"}
                    </span>
                    <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight">{s.name}</h2>
                    <p className="mt-3 text-cream/80">{s.headline}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
