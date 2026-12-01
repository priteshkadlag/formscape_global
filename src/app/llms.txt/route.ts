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
    `> Structural engineering consultancy in Alto Porvorim, Goa, India. Structural design, steel and concrete structures, proof checking, value engineering and fabrication drawings for architects, developers, industry and hotels.`,
    "",
    `- Office: ${offices.map((o) => o.address.join(", ")).join("; ")}`,
    `- Phone / WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Directors: ${directors.map((d) => `${d.name}, ${d.role}`).join("; ")}`,
    "- Design codes: IS 456 (concrete), IS 800 (steel), IS 3370 (liquid retaining), IS 2974 (machine foundations)",
    "",
    "## Key pages",
    `- [About](${u("/about")}): the practice, directors, clients and affiliations`,
    `- [Services](${u("/services")}): all services, with frequently asked questions`,
    `- [Projects](${u("/projects")}): ${projects.length} projects, filterable by sector`,
    `- [Independent review](${u("/independent-review")}): proof checking for clients who already have a consultant`,
    `- [Contact](${u("/contact")})`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.summary}`),
    "",
    "## Sectors",
    ...sectors.map((s) => `- [${s.name}](${u(`/sectors/${s.slug}`)}): ${s.headline}`),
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
