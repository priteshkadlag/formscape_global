import Image from "next/image";
import Link from "next/link";
import { type Project, projectCover } from "@/content/projects";
import { sectors } from "@/content/sectors";

export default function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const sector = sectors.find((s) => project.sectors.includes(s.slug));
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        <Image
          src={projectCover(project)}
          alt={project.alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {sector && (
          <span className="absolute left-3 top-3 bg-lime px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-ink">
            {sector.short}
          </span>
        )}
        {project.caseStudy && (
          <span className="absolute bottom-3 left-3 bg-ink px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-cream">
            Case study
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight md:text-2xl">
        <span className="link-underline">{project.name}</span>
      </h3>
      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.2em] opacity-60">{project.location}</p>
    </Link>
  );
}
