// Site-wide settings and home page copy. Longer content lives next to this
// file: services.ts, sectors.ts, projects.ts, company.ts.
//
// `published: false` (in those files) hides an item everywhere on the site.
// Use it for anything the client has not yet approved, so no unverified claim
// goes live.

import { directors } from "./company";
import { featuredProjects, projectCover, projects as projectList } from "./projects";
import { sectors as sectorList } from "./sectors";
import { services as serviceList } from "./services";

export type Office = {
  city: string;
  label: string;
  address: string[];
  landmark?: string;
  mapsHref: string;
};

const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Offices, head office first. To add the Mumbai office, append an entry here;
// it then appears on the Contact page, in the footer and in structured data.
export const offices: Office[] = [
  {
    city: "Goa",
    label: "Head office, Goa",
    address: [
      "Office No. 113/114, First Floor, Building No. S3",
      "Nova Cidade Complex, Alto – Porvorim",
      "Goa 403521",
    ],
    landmark: "Near Mall De Goa",
    mapsHref: mapsSearch("Nova Cidade Complex, Alto Porvorim, Goa 403521"),
  },
  // {
  //   city: "Mumbai",
  //   label: "Mumbai office",
  //   address: ["<line 1>", "<line 2>", "Mumbai <PIN>"],
  //   mapsHref: mapsSearch("<full address>"),
  // },
];

export const site = {
  name: "Formscape Global",
  tagline: "Rethinking Structural Engineering",
  phone: "+91 99219 99974",
  phoneHref: "tel:+919921999974",
  whatsapp: "919921999974",
  email: "nayan@formscapeglobal.com",
  address: offices[0].address,
  landmark: offices[0].landmark,
  mapsHref: offices[0].mapsHref,
  social: [
    { label: "LinkedIn", href: "https://in.linkedin.com/in/nayan-fatania-b45277102" },
    { label: "Instagram", href: "https://www.instagram.com/nayanfatania_associates/" },
    { label: "Facebook", href: "https://www.facebook.com/formscapeglobal" },
    { label: "X", href: "https://twitter.com/nayn0507" },
  ],
  url: "https://formscapeglobal.com",
  mapEmbed:
    "https://maps.google.com/maps?q=Nova%20Cidade%20Complex%2C%20Alto%20Porvorim%2C%20Goa%20403521&t=m&z=16&output=embed&iwloc=near",
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Sectors", href: "/sectors" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  caption: "Formscape Global · Structural engineers",
  one: ["Before a building", "stands,"],
  two: ["someone proves", "it can."],
  three: ["Every span.", "Every load.", "Accounted for."],
  four: {
    caption: "Rethinking structural engineering",
    lines: ["Structuring", "the future."],
    body: "Structural engineers working alongside architects and builders, from the first concept to the last drawing.",
  },
};

export const about = {
  eyebrow: "Who we are",
  statement:
    "We are structural engineers who work closely with architects and builders to turn a vision into something that stands. Designed, detailed and checked, from concept to construction documents.",
  pillars: [
    {
      title: "Explore",
      body: "Every brief starts with options. We test systems and materials until the structure fits the architecture, not the other way round.",
      image: "/images/wada.jpg",
      alt: "Column reinforcement cages rising from a slab on site",
    },
    {
      title: "Transform",
      body: "Drawings become frames, slabs and roofs. We stay with the project from analysis through to support on site.",
      image: "/images/sd.jpeg",
      alt: "Steel roof trusses erected over an industrial floor",
    },
    {
      title: "Elevate",
      body: "Leaner sections, cleaner details, fewer surprises during construction. Quality and economy, raised together.",
      image: "/images/verla.jpeg",
      alt: "Formscape engineers checking slab reinforcement on site",
    },
  ],
  image: { src: "/images/verla.jpeg", alt: "Formscape engineers checking slab reinforcement on site" },
};

// The home page "What we do" scene shows eight services.
export const services = serviceList
  .filter((x) => x.home)
  .map((x) => ({ slug: x.slug, title: x.title, body: x.summary }));

export const sectors = [
  "Villas",
  "Factories",
  "Industrial sheds",
  "Stack towers",
  "Breweries",
  "Showrooms",
  "Swimming pools",
  "Steel roofs",
];

// Home page filmstrip: featured projects with their cover photo.
export const projects = featuredProjects.slice(0, 8).map((p) => ({
  slug: p.slug,
  name: p.name,
  place: p.location,
  type: sectorList.find((sec) => p.sectors.includes(sec.slug))?.short ?? "",
  detail: p.summary,
  image: projectCover(p),
  alt: p.alt,
}));

export const numbers = [
  { value: projectList.length, suffix: "", label: "Projects in the portfolio" },
  { value: 30, suffix: " m", label: "Exhaust stack towers at Mopa Airport and Vizag Port" },
  { value: 20, suffix: " m", label: "Clear-span steel portal frame at Banda" },
  { value: 4, suffix: "", label: "States served: Goa, Maharashtra, Gujarat, Andhra Pradesh" },
];

export const team = directors.map((d) => ({ name: d.name, role: d.role, body: d.bio, photo: d.photo }));
