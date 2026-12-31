// Site-wide settings and home page copy. Longer content lives next to this
// file: services.ts, sectors.ts, projects.ts, company.ts.
//
// `published: false` (in those files) hides an item everywhere on the site.
// Use it for anything the client has not yet approved, so no unverified claim
// goes live.

import { clients, directors } from "./company";
import { featuredProjects, projectCover } from "./projects";
import { sectors as sectorList } from "./sectors";

export type Office = {
  city: string;
  label: string;
  /** Empty until the street address is confirmed; the office then shows by city only. */
  address: string[];
  landmark?: string;
  mapsHref?: string;
};

const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Offices, head office first. Each entry appears on the Contact page, in the
// footer and in structured data.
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
  // Street address not supplied yet (Dec 2026). Fill in `address` and add
  // `mapsHref: mapsSearch("<full address>")` once Nayan confirms it.
  {
    city: "Mumbai",
    label: "Mumbai office",
    address: [],
  },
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
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

// Track record. "75+ completed projects" and "2 million sq ft" are from the
// client's company profile PDF; "15+ years" is from their Dec 2026 feedback.
// Update these here when the client sends newer figures.
export const track = { completed: "75+", years: "15+", area: "2 million" };

export const hero = {
  eyebrow: "Structural engineers · Goa & Mumbai",
  title: ["Safe structures that", "are efficient to build."],
  body: "Formscape Global designs the structure of villas, resorts, showrooms and factories. We work alongside architects and developers to open up space and use less steel and concrete.",
  services: [
    { label: "RCC structures", href: "/services/concrete-structures" },
    { label: "Steel & long-span", href: "/services/steel-structures" },
    // `wide`: left out on phones, where space above the fold is tight.
    { label: "RCC + steel", href: "/services/composite-structures", wide: true },
    { label: "Value engineering", href: "/services/value-engineering" },
    { label: "Proof checking", href: "/services/proof-checking" },
  ],
  mobilePhoto: "/images/projects/caculo-mall-roof-panaji/03.jpg",
  photos: [
    {
      src: "/images/projects/isprava-mandrem/01.jpg",
      alt: "Hillside villas at Mandrem with swimming pools raised above the slope",
      caption: "Estates and villas, Mandrem",
      href: "/projects/isprava-mandrem",
    },
    {
      src: "/images/projects/caculo-mall-roof-panaji/03.jpg",
      alt: "Long-span steel roof trusses over the Caculo Mall terrace",
      caption: "Mall roof, Panaji",
      href: "/projects/caculo-mall-roof-panaji",
    },
    {
      src: "/images/projects/pai-kane-shed-8400-banda/01.jpg",
      alt: "Completed 8,400 m² Pai Kane shed at Banda",
      caption: "Factory, Banda",
      href: "/projects/pai-kane-shed-8400-banda",
    },
  ],
  stats: [
    { value: track.completed, label: "Projects completed" },
    { value: track.years, label: "Years of experience" },
    { value: track.area, label: "Sq ft covered" },
    { value: "₹80 lakh", label: "Saved on one factory at Banda" },
  ],
};

// "In brief" section straight after the hero. The savings are the client's own
// figures, from the case study pages of the company profile PDF.
export const overview = {
  who: "A structural engineering consultancy that works alongside architects and developers. We design structures that are safe, practical to build and use no more material than they need.",
  columns: [
    {
      title: "What we do",
      items: ["Structural design in RCC and steel", "Long-span and composite structures", "Proof checking", "Fabrication drawings"],
    },
    {
      title: "What we offer",
      items: ["Fewer columns, more open space", "Lower structural cost", "Drawings ready for site", "Support during construction"],
    },
    {
      title: "Our expertise",
      items: ["Column-free spans up to 34 m", "Sloping and difficult sites", "Retrofitting old buildings", "Towers for cyclonic wind"],
    },
  ],
  impact: [
    {
      value: "₹80 lakh",
      what: "saved on a manufacturing unit",
      where: "Pai Kane Group, Banda: 4,000 m², from ₹8,000 down to ₹6,000 per m²",
      href: "/services/value-engineering",
    },
    {
      value: "8,000 kg",
      what: "less steel in a warehouse",
      where: "Yanni Infra Projects, Insuli: a saving of about ₹10 lakh",
      href: "/projects/warehouse-insuli",
    },
    {
      value: "₹5–7 lakh",
      what: "saved on each villa",
      where: "Isprava, Goa: repeated across 60 villas",
      href: "/projects",
    },
    {
      value: "34 m",
      what: "span without a single column",
      where: "KIA Motors showroom, Verna",
      href: "/projects/kia-motors-showroom-verna",
    },
  ],
};

export const about = {
  eyebrow: "Who we are",
  statement:
    "We are structural engineers who work with architects and developers on the structure of their buildings. We design, detail and check it, from the first conversation through to inspections on site.",
  pillars: [
    {
      title: "Explore",
      body: "Every brief starts with options. We test structural systems and materials until one fits the architecture.",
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
      body: "We aim for leaner sections and cleaner details, which means fewer surprises during construction and less material to pay for.",
      image: "/images/verla.jpeg",
      alt: "Formscape engineers checking slab reinforcement on site",
    },
  ],
  image: { src: "/images/verla.jpeg", alt: "Formscape engineers checking slab reinforcement on site" },
};

// Design and cost optimisation: the practice's main strength (client feedback,
// Dec 2026). Shown on the home page straight after the Explore / Transform /
// Elevate cards, and on the About and Services pages.
export const optimisation = {
  eyebrow: "Our strength · Design + cost optimisation",
  title: ["We optimise the", "architect's plan", "before it is built."],
  intro:
    "Before any member is sized, our founders and senior engineers go through the architect's plans and look for the most efficient structure that serves the design. It takes time, and it is the most important part of a building. It is also why most clients come to us.",
  points: [
    {
      title: "Fewer columns, more open space",
      body: "We rework the grid and the beam layout so columns can be dropped or moved, giving you more open, usable floor area.",
    },
    {
      title: "Columns, beams and walls",
      body: "Every element is reviewed: column sizes and positions, beam depths and spans, and which walls are asked to carry load.",
    },
    {
      title: "A lower structural cost",
      body: "Leaner sections and a better system mean less concrete and steel. Structure is a large share of what a building costs, so the saving is real.",
    },
  ],
  experience: {
    value: "15+",
    label: "years of experience",
    body: "Our suggestions come from experience. When you sign us on, you get 15+ years of structural knowledge applied to your plans.",
  },
  // Placeholder until Nayan shares optimisation before/after images. Cropped to
  // the top of the sheet so the title block (old practice name) never shows.
  image: { src: "/images/drawings/structural-1.jpg", alt: "Roof plan, mezzanine plan and steel frame sections from a Formscape general arrangement drawing" },
};

// Value proposition on the home page: why structure matters, why this practice,
// why now (client's "Formscape" sheet, 31 Dec 2026). Claims come from the
// client's FAQ document and the track record above.
export const why = {
  title: ["Before you think", "of a building, think", "of Formscape."],
  reasons: [
    {
      title: "Why structure matters",
      body: "Roughly 35% of what a building costs is structure. If the design is not settled before work starts, unexpected costs and delays show up on site.",
    },
    {
      title: "Why Formscape",
      body: `We look for the most efficient structure that respects the architect's vision, without compromising safety. That comes from ${track.years} years of experience, ${track.completed} completed projects and work for more than ${Math.floor(clients.length / 10) * 10} developers, industries, hotels and architects.`,
    },
    {
      title: "Why start now",
      body: "We aim to finish the structural drawings before construction begins. You see the quantities and the cost before you commit, while changes are still easy to make.",
    },
  ],
};

// The home page "What we do" scene.
export const services = [
  {
    title: "RCC Structures",
    body: "Structural design in reinforced concrete for villas, housing, commercial and institutional buildings, to IS 456.",
  },
  {
    title: "Steel Structures",
    body: "Portal frames, trusses and steel roofs designed for strength, durability and economy, to IS 800.",
  },
  {
    title: "Long-Span Structures",
    body: "Our forte. Clear spans for showrooms, factories, sheds and roofs, with no columns in the way.",
  },
  {
    title: "RCC + Steel",
    body: "The best of both worlds: concrete where it performs best, steel where it saves weight and time.",
  },
  {
    title: "Value Engineering",
    body: "The same safety and performance at a lower cost, by comparing systems and optimising every member.",
  },
];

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
  { value: 75, suffix: "+", label: "Projects completed" },
  { value: 2, suffix: "M", label: "Square feet covered" },
  { value: 34, suffix: " m", label: "Column-free span at the KIA showroom, Verna" },
  { value: 30, suffix: " m", label: "Exhaust stack towers at Mopa Airport and Vizag Port" },
];

export const team = directors.map((d) => ({ name: d.name, role: d.role, body: d.bio, photo: d.photo }));
