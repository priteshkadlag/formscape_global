import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import ProjectExplorer from "@/components/ProjectExplorer";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { track } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Structural Engineering Projects",
  description:
    "Projects across Goa, Maharashtra and Andhra Pradesh: villas, resorts, showrooms, breweries, industrial sheds, mall roofs and 30 m stack towers.",
  path: "/projects",
  image: "/images/projects/caculo-mall-roof-panaji/01.jpg",
});

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our projects"
        title="Structures we have engineered."
        body={`${track.completed} projects completed. Here are ${projects.length} of our projects across Goa, Maharashtra and Andhra Pradesh, from private villas to industrial plants.`}
        crumbs={[{ label: "Projects", href: "/projects" }]}
        image="/images/projects/caculo-mall-roof-panaji/01.jpg"
      />
      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-24">
          <ProjectExplorer projects={projects} sectors={sectors} />
        </div>
      </section>
      <CtaBand title="Your project could be next." cta="Discuss a similar project" />
    </>
  );
}
