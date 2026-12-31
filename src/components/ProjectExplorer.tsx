"use client";

import { useSyncExternalStore } from "react";
import type { Project } from "@/content/projects";
import type { Sector } from "@/content/sectors";
import ProjectCard from "./ProjectCard";

// The filter lives in the URL hash, so /projects#residential opens the list
// already filtered and a filtered list can be shared as a link.
const FILTER_EVENT = "fs:filter";
const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(FILTER_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(FILTER_EVENT, onChange);
  };
};
const setFilter = (slug: string) => {
  window.history.replaceState(null, "", slug === "all" ? window.location.pathname : `#${slug}`);
  window.dispatchEvent(new Event(FILTER_EVENT));
};

// Category filter over the full project list (brief task 9).
export default function ProjectExplorer({ projects, sectors }: { projects: Project[]; sectors: Sector[] }) {
  const options = [
    { slug: "all", label: "All projects", count: projects.length },
    { slug: "case-studies", label: "Case studies", count: projects.filter((p) => p.caseStudy).length },
    ...sectors
      .map((s) => ({ slug: s.slug, label: s.short, count: projects.filter((p) => p.sectors.includes(s.slug)).length }))
      .filter((o) => o.count > 0),
  ];
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const active = options.some((o) => o.slug === hash) ? hash : "all";
  const shown = active === "all" ? projects : active === "case-studies" ? projects.filter((p) => p.caseStudy) : projects.filter((p) => p.sectors.includes(active as Sector["slug"]));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.slug === active;
          return (
            <button
              key={o.slug}
              id={o.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(o.slug)}
              className={`flex h-11 scroll-mt-28 items-center gap-2 border px-4 text-sm font-semibold transition-colors duration-300 ${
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
