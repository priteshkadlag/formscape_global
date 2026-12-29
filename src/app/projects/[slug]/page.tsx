import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import { getProject, projectCover, projectPhotos, projects } from "@/content/projects";
import { sectors } from "@/content/sectors";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  // "Saptkoteshwar, Saptkoteshwar" reads badly: add the town only when the name lacks it.
  const town = project.location.split(",")[0].trim();
  const name = project.name.toLowerCase();
  const named = town.split(/\s+/).some((w) => w.length > 3 && name.includes(w.toLowerCase())) || /\b(gmc|idc)\b/.test(name);
  const title = named ? project.name : `${project.name}, ${town}`;
  return pageMeta({
    title,
    description: `${project.summary} Structural engineering by Formscape Global, ${project.location}.`,
    path: `/projects/${project.slug}`,
    image: projectCover(project),
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const projectSectors = sectors.filter((s) => project.sectors.includes(s.slug));
  const facts = [
    { label: "Location", value: project.location },
    project.client && { label: "Client", value: project.client },
    project.architect && { label: "Architect", value: project.architect },
    project.scope && { label: "Scope", value: project.scope },
    ...(project.specs ?? []),
  ].filter(Boolean) as { label: string; value: string }[];

  const study = project.caseStudy;
  const studyLists = study && [
    { title: "The challenge", items: study.challenges },
    { title: "What we designed", items: study.solutions },
    { title: "The result", items: study.results },
  ];

  const related = projects
    .filter((p) => p.slug !== project.slug && p.sectors.some((s) => project.sectors.includes(s)))
    .sort((a, b) => b.photos - a.photos)
    .slice(0, 3);

  return (
    <>
      <PageIntro
        eyebrow={projectSectors.map((s) => s.short).join(" · ")}
        title={project.name}
        body={project.summary}
        crumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.name, href: `/projects/${project.slug}` },
        ]}
        image={projectCover(project)}
        imageAlt={project.alt}
      />

      <section className="bg-cream text-slate">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-4">
            <dl className="divide-y divide-slate/15 border-y border-slate/15">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[8rem_1fr] gap-4 py-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-slate/55">{f.label}</dt>
                  <dd className="font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-2">
              {projectSectors.map((s) => (
                <Link
                  key={s.slug}
                  href={`/sectors/${s.slug}`}
                  className="border border-slate/25 px-3 py-2 text-sm font-semibold transition-colors hover:border-slate"
                >
                  {s.name} →
                </Link>
              ))}
            </div>
            {project.renders?.length && (
              <p className="mt-6 text-sm text-slate/60">Some images are architectural renders.</p>
            )}
          </aside>
          <div className="lg:col-span-8">
            <h2 className="sr-only">Photos</h2>
            <Gallery photos={projectPhotos(project)} columns="sm:grid-cols-2" />
          </div>
        </div>
      </section>

      {study && studyLists && (
        <section aria-labelledby="case-study" className="bg-cream text-slate">
          <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-28">
            <div className="border-t border-slate/15 pt-16 md:pt-24">
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">Case study</p>
              <h2
                id="case-study"
                className="max-w-4xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em]"
              >
                {study.headline}
              </h2>
              <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate/75">{study.intro}</p>
            </div>
            <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
              {studyLists.map((l) => (
                <div key={l.title} className="border-t-2 border-slate pt-5">
                  <h3 className="text-xl font-bold">{l.title}</h3>
                  <ul className="mt-4 divide-y divide-slate/15">
                    {l.items.map((item) => (
                      <li key={item} className="flex gap-3 py-3 leading-relaxed">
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
      )}

      {related.length > 0 && (
        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em]">
                Related projects
              </h2>
              <Link href="/projects" className="link-underline font-semibold">
                All projects →
              </Link>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Planning something similar?" cta="Discuss a similar project" />
    </>
  );
}
