import { directors, faqs } from "@/content/company";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { services } from "@/content/services";
import { offices, site } from "@/content/site";

// /llms.txt: a plain-text summary of the site for AI assistants and answer
// engines (llmstxt.org format). Generated from the content files at build time.
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> Structural engineering consultancy in Alto Porvorim, Goa, India, with an office in Mumbai. Known for design and cost optimisation: senior engineers review the architect's plans to find the most efficient structure (fewer columns, better beam layouts, lower structural cost). Also RCC, steel, long-span and composite structures, value engineering, proof checking and fabrication drawings for architects, developers, industry and hotels.`,
    "",
    `- Offices: ${offices.map((o) => (o.address.length ? o.address.join(", ") : o.city)).join("; ")}`,
    `- Phone / WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Directors: ${directors.map((d) => `${d.name}, ${d.role}`).join("; ")}`,
    "- Design codes: IS 456 (concrete), IS 800 (steel), IS 3370 (liquid retaining), IS 2974 (machine foundations)",
    "",
    "## Key pages",
    `- [About](${u("/about")}): the practice, directors, clients and affiliations`,
    `- [Services](${u("/services")}): all services, with frequently asked questions`,
    `- [Projects](${u("/projects")}): ${projects.length} projects, filterable by category`,
    `- [Independent review](${u("/independent-review")}): proof checking for clients who already have a consultant`,
    `- [Contact](${u("/contact")})`,
    "",
    "## Project categories",
    ...sectors.map((s) => `- ${s.name}: ${s.covers}`),
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.summary}`),
    "",
    "## Selected projects",
    ...projects
      .filter((p) => p.featured)
      .map((p) => `- [${p.name}, ${p.location}](${u(`/projects/${p.slug}`)}): ${p.summary}`),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
