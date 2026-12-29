"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import type { Sector } from "@/content/sectors";
import ProjectCard from "./ProjectCard";

// Sector filter over the full project list (brief task 9).
export default function ProjectExplorer({ projects, sectors }: { projects: Project[]; sectors: Sector[] }) {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? projects : active === "case-studies" ? projects.filter((p) => p.caseStudy) : projects.filter((p) => p.sectors.includes(active as Sector["slug"]));
  const options = [
    { slug: "all", label: "All projects", count: projects.length },
    { slug: "case-studies", label: "Case studies", count: projects.filter((p) => p.caseStudy).length },
    ...sectors
      .map((s) => ({ slug: s.slug, label: s.short, count: projects.filter((p) => p.sectors.includes(s.slug)).length }))
      .filter((o) => o.count > 0),
  ];

  return (
    <div>
      <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.slug === active;
          return (
            <button
              key={o.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(o.slug)}
              className={`flex h-11 items-center gap-2 border px-4 text-sm font-semibold transition-colors duration-300 ${
                on ? "border-ink bg-ink text-cream" : "border-slate/25 hover:border-slate"
              }`}
            >
              {o.label}
              <span className={`font-mono text-xs ${on ? "text-lime" : "opacity-50"}`}>{o.count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <h2 className="sr-only">Project list</h2>
      <ul aria-label="Projects" className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.slug}>
            <ProjectCard project={p} priority={i < 3} />
          </li>
        ))}
      </ul>
    </div>
  );
}
