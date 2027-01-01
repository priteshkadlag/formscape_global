import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import PageIntro from "@/components/PageIntro";
import ProjectCard from "@/components/ProjectCard";
import { getProject, projectCover, projectPhotoSets, projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { services } from "@/content/services";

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

const label = "text-xs font-semibold uppercase tracking-[0.14em] text-slate/55";

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const projectSectors = sectors.filter((s) => project.sectors.includes(s.slug));
  const provided = services.filter((s) => project.services?.includes(s.slug));

  // The callout: an explicit highlight, otherwise the project's headline dimension
  // (which then moves out of the details list so it isn't shown twice).
  const keySpec = project.highlight ? undefined : project.specs?.find((s) => /span|height/i.test(s.label));
  const highlight = project.highlight ?? (keySpec && `${keySpec.label}: ${keySpec.value}.`);

  const details = [
    project.client && { label: "Client", value: project.client },
    project.architect && { label: "Architect", value: project.architect },
    { label: "Location", value: project.location },
    project.status && { label: "Status", value: project.status },
    project.scope && { label: "Scope", value: project.scope },
    ...(project.specs ?? []).filter((s) => s !== keySpec),
  ].filter(Boolean) as { label: string; value: string }[];

  const { final, construction } = projectPhotoSets(project);

  const study = project.caseStudy;
  const studyLists = study && [
    { title: "Engineering challenges", items: study.challenges },
    { title: "Engineering solutions", items: study.solutions },
    { title: "Value delivered", items: study.results },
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
        crumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.name, href: `/projects/${project.slug}` },
        ]}
        image={projectCover(project)}
        imageAlt={project.alt}
      />

      <section className="bg-cream text-slate">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em]">Project details</h2>
            <dl className="mt-6 space-y-5">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className={label}>{d.label}</dt>
                  <dd className="mt-1 font-medium leading-snug">{d.value}</dd>
                </div>
              ))}
              {provided.length > 0 && (
                <div>
                  <dt className={label}>Services provided by Formscape</dt>
                  <dd className="mt-1 font-medium leading-snug">
                    {provided.map((s, i) => (
                      <span key={s.slug}>
                        {i > 0 && ", "}
                        <Link href={`/services/${s.slug}`} className="underline underline-offset-4 hover:text-ink">
                          {s.title}
                        </Link>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
            {project.renders?.length && (
              <p className="mt-8 text-sm text-slate/60">Some images are architectural renders.</p>
            )}
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <p className="text-[clamp(1.4rem,2.4vw,2.1rem)] font-semibold leading-[1.3] tracking-[-0.01em]">
              {project.summary}
            </p>
            {project.description && (
              <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-slate/80">
                {project.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
            {highlight && (
              <div className="mt-12 flex items-center gap-6 border-y-4 border-slate py-8 md:gap-8">
                <span aria-hidden="true" className="h-5 w-9 shrink-0 -skew-y-[26deg] bg-lime" />
                <p className="border-l border-slate/30 pl-6 text-xl font-semibold leading-snug md:pl-8 md:text-2xl">
                  {highlight}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-[1600px] space-y-16 px-5 pb-20 md:px-10 md:pb-28">
          <div>
            <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-slate/60">
              {construction.length > 0 ? "Completed" : "Photos"}
            </h2>
            <Gallery photos={final} />
          </div>
          {construction.length > 0 && (
            <div>
              <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-slate/60">During construction</h2>
              <Gallery photos={construction} />
            </div>
          )}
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
              <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-slate/75">
                {study.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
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
            {study.expertise && (
              <div className="mt-14">
                <h3 className="text-xl font-bold">Expertise applied</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {study.expertise.map((item) => (
                    <li key={item} className="border border-slate/25 px-3 py-2 text-sm font-semibold">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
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
