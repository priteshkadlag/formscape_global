import type { MetadataRoute } from "next";
import { associates } from "@/content/associates";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/services",
    "/methodology",
    "/sample-drawings",
    "/projects",
    "/independent-review",
    ...(associates.published ? ["/associates"] : []),
    "/careers",
    "/contact",
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, priority: 0.7 })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, priority: 0.6 })),
  ];
}
