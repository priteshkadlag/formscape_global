// Project portfolio. Sources: the project list on formscapeglobal.com and the
// client's "Project Photos" Drive folder (Nov 2026). Photos live in
// /public/images/projects/<slug>/01.jpg, 02.jpg, ... (01 is the cover).
//
// Several entries on the old site described the same job under two names
// (e.g. "Serraulim Villa" and "7 Row Villas, Serraulim"). They are merged here;
// each merge is noted in `note` so the client can confirm it.
//
// `published: false` hides a project everywhere (listing, detail page, sitemap).
//
// Final vs construction photos: when Nayan sends the "Final" and "Construction"
// sets, add them to the project folder and list the construction-stage photo
// numbers in `construction` (e.g. [6, 7, 8]). The project page then shows two
// galleries, "Completed" and "During construction". Without it, one gallery.

import type { SectorSlug } from "./sectors";

export type Spec = { label: string; value: string };

export type Project = {
  slug: string;
  name: string;
  location: string;
  client?: string;
  architect?: string;
  sectors: SectorSlug[];
  /** One or two sentences. Facts only: no figures the client has not supplied. */
  summary: string;
  /** Longer write-up under the lead statement on the project page. */
  description?: string[];
  /** One standout fact for the callout box. Defaults to the span or height spec. */
  highlight?: string;
  /** e.g. "Completed in 2023" or "Under construction". */
  status?: string;
  /** Slugs from services.ts, listed as "Services provided by Formscape". */
  services?: string[];
  scope?: string;
  specs?: Spec[];
  /** Number of photos in the project's image folder. */
  photos: number;
  /** Photo numbers (1-based) that show the project under construction. */
  construction?: number[];
  /** Alt text for the cover photo (01.jpg). */
  alt: string;
  /** Renders, not site photos. */
  renders?: boolean;
  featured?: boolean;
  published: boolean;
  /** Internal: open questions for the client. Never rendered. */
  note?: string;
};

const all: Project[] = [
  {
    slug: "kia-motors-showroom-verna",
    name: "KIA Motors Showroom",
    location: "Verna, Goa",
    client: "KIA Motors dealership",
    sectors: ["commercial-institutional"],
    summary:
      "Structural design of a car showroom and workshop: a long-span steel frame with lattice trusses carrying the roof over an open display floor.",
    scope: "Structural design",
    photos: 8,
    alt: "Completed KIA Motors showroom at Verna with its red fascia and glazed front",
    featured: true,
    published: true,
    note: "Confirm the client name (dealer company) to display.",
  },
  {
    slug: "latambarcem-brewery-bicholim",
    name: "Latambarcem Breweries",
    location: "Bicholim, Goa",
    client: "Latambarcem Breweries Pvt. Ltd.",
    architect: "Roheet Hede",
    sectors: ["industrial-manufacturing", "rehabilitation-retrofitting"],
    summary:
      "An old industrial building converted into a working brewery. The roof was replaced with a new steel portal frame structure spanning 18 m, set within the existing walls.",
    specs: [
      { label: "Area", value: "1,200 m²" },
      { label: "Span", value: "18 m steel portal frame" },
      { label: "Columns", value: "Universal beams" },
      { label: "Lattice", value: "Tata 310 RHS/SHS" },
      { label: "Connections", value: "Bolted / welded" },
    ],
    photos: 9,
    construction: [2, 3, 4, 5, 6, 7],
    alt: "Finished brewery building at Bicholim with a glazed steel-framed facade",
    featured: true,
    published: true,
  },
  {
    slug: "caculo-mall-roof-panaji",
    name: "Caculo Mall Structural Roof",
    location: "Panaji, Goa",
    client: "Caculo Group",
    sectors: ["commercial-institutional"],
    summary:
      "A new steel roof over the terrace of Caculo Mall: space-frame trusses on steel columns, built above an occupied building in the centre of Panaji.",
    scope: "Structural roof",
    photos: 5,
    alt: "Steel roof trusses being erected over the Caculo Mall terrace in Panaji",
    featured: true,
    published: true,
  },
  {
    slug: "planet-hollywood-utorda",
    name: "Planet Hollywood Beach Resort",
    location: "Utorda, Goa",
    client: "Planet Hollywood Goa",
    sectors: ["hospitality"],
    summary: "Steel-framed structures at the Planet Hollywood beach resort site in Utorda.",
    photos: 7,
    alt: "Steel frame being erected at the Planet Hollywood resort site at sunset",
    featured: true,
    published: true,
    note: "Confirm scope of work (Drive folder has site photos only).",
  },
  {
    slug: "goa-glass-fibre-unit",
    name: "Glass Fibre Manufacturing Unit",
    location: "Goa",
    client: "Goa Glass Fibre (Binani 3B)",
    sectors: ["industrial-manufacturing"],
    summary: "A multi-storey steel-clad manufacturing building for Goa Glass Fibre, part of Binani 3B.",
    photos: 3,
    alt: "Multi-storey steel-clad glass fibre manufacturing building",
    featured: true,
    published: true,
    note: "Confirm location, scope and Formscape vs SACPL attribution (brief, Portfolio sheet).",
  },
  {
    slug: "dry-mix-plant-banda",
    name: "Dry Mix Mortar Plant",
    location: "Banda, Maharashtra",
    client: "Yanni Infra Projects Pvt. Ltd.",
    sectors: ["industrial-manufacturing", "warehousing-logistics"],
    summary:
      "A dry mix mortar plant: twin steel portal frame bays spanning 15 m each, with the process tower alongside.",
    specs: [
      { label: "Area", value: "1,200 m²" },
      { label: "Span", value: "2 × 15 m steel portal frames" },
      { label: "Columns", value: "Universal beams" },
      { label: "Lattice", value: "Tata 310 RHS/SHS" },
      { label: "Connections", value: "Bolted" },
    ],
    photos: 9,
    alt: "Completed blue-clad dry mix mortar plant at Banda",
    featured: true,
    published: true,
  },
  {
    slug: "stack-tower-visakhapatnam-port",
    name: "Exhaust Stack Tower, Visakhapatnam Port",
    location: "Visakhapatnam, Andhra Pradesh",
    client: "Pai Kane Group",
    sectors: ["industrial-manufacturing"],
    summary: "Analysis and design of a 30 m steel stack tower for dead load and cyclonic wind loads.",
    specs: [
      { label: "Height", value: "30 m" },
      { label: "Design loads", value: "Dead load, cyclonic wind" },
    ],
    photos: 2,
    alt: "30 m lattice exhaust stack tower at Visakhapatnam Port",
    featured: true,
    published: true,
  },
  {
    slug: "stack-tower-mopa-airport",
    name: "Exhaust Stack Tower, Mopa Airport",
    location: "Mopa International Airport, Goa",
    client: "Pai Kane Group",
    sectors: ["industrial-manufacturing"],
    summary: "Analysis and design of a 30 m steel stack tower for dead load and wind loads.",
    specs: [
      { label: "Height", value: "30 m" },
      { label: "Design loads", value: "Dead load, wind" },
    ],
    photos: 1,
    alt: "Lattice stack tower being lifted into place by a mobile crane at Mopa",
    published: true,
    note: "The same crane photo also appears in the Drive 'Visakhapatnam' folder; confirm which site it shows.",
  },
  {
    slug: "villas-parra",
    name: "Villas at Parra",
    location: "Parra, Goa",
    client: "Zedpoint Homes",
    architect: "Shikhar Dingra",
    sectors: ["villas-residences"],
    summary:
      "Private villas combining a steel frame with laterite masonry and RCC slabs, under a steep pitched roof.",
    photos: 10,
    alt: "Villa at Parra under construction, showing its steel frame and pitched roof",
    featured: true,
    published: true,
    note: "Merged: old-site '3 Villa at Parra' and 'Design of G+1 Villas, Parra' with Drive 'Zedpoint Homes/Parra'.",
  },
  {
    slug: "urvi-residences",
    name: "Urvi",
    location: "Goa",
    client: "Zedpoint Homes",
    sectors: ["villas-residences"],
    summary: "Residential development by Zedpoint Homes: RCC frame on isolated footings and raft foundations.",
    photos: 7,
    alt: "Foundation and column reinforcement on the Urvi site",
    published: true,
    note: "Confirm location and scope (zedpoint.in/project/urvi).",
  },
  {
    slug: "wadi-house-siolim",
    name: "Wadi House",
    location: "Siolim, Goa",
    client: "Zedpoint Homes",
    sectors: ["villas-residences"],
    summary: "A two-storey private villa with a pool, in Siolim.",
    photos: 5,
    alt: "Architectural render of Wadi House, a white two-storey villa at dusk",
    renders: true,
    published: true,
    note: "Merged: old-site 'Villa at Siolim' (same render) with Drive 'wadi house, Siolim'. Photos 01-04 are renders.",
  },
  {
    slug: "kings-mansion-candolim",
    name: "Kings Mansion Resort",
    location: "Candolim, Goa",
    architect: "Gauravi Creations",
    sectors: ["hospitality", "rehabilitation-retrofitting"],
    summary: "Redesign and extension of the Kings Mansion resort buildings in Candolim.",
    scope: "Redesign and extension",
    photos: 6,
    alt: "Kings Mansion resort building in Candolim during its extension",
    featured: true,
    published: true,
  },
  {
    slug: "row-villas-serraulim",
    name: "Row Villas, Serraulim",
    location: "Margao, Goa",
    architect: "Pratik Kurtarkar",
    sectors: ["villas-residences"],
    summary: "Seven RCC-framed row villas at Serraulim.",
    photos: 2,
    alt: "Concrete frame of the Serraulim row villas under construction",
    published: true,
    note: "Merged: old-site 'Serraulim Villa' and '7 Row Villas, Serraulim, Margao'.",
  },
  {
    slug: "sarjyotishis-wada-kavlem",
    name: "Sarjyotishi's Wada",
    location: "Kavlem, Ponda, Goa",
    architect: "Roheet Hede",
    sectors: ["villas-residences", "rehabilitation-retrofitting"],
    summary: "Renovation of a traditional Goan house (wada) at Kavlem.",
    scope: "Renovation",
    photos: 2,
    alt: "Reinforcement and new concrete work at Sarjyotishi's Wada",
    published: true,
    note: "Merged: old-site 'Sarjyotishis Wada' and 'Proposed Renovation of Sarjyotishis House'.",
  },
  {
    slug: "villas-verla-canca",
    name: "14 Villas, Verla Canca",
    location: "Verla Canca, Goa",
    architect: "Shikhar Dingra",
    sectors: ["villas-residences"],
    summary: "A development of fourteen G+2 villas.",
    photos: 2,
    alt: "Architectural render of the Verla villas with arched facades",
    renders: true,
    published: true,
    note: "Merged: old-site '14 Villa G+2, Verla canca' and 'Villas at Verla'. Photo 01 is a render.",
  },
  {
    slug: "pai-kane-shed-banda",
    name: "Industrial Shed for Pai Kane Group",
    location: "Banda, Maharashtra",
    client: "Pai Kane Group",
    sectors: ["industrial-manufacturing", "warehousing-logistics"],
    summary: "A 1,500 m² industrial shed: steel portal frame spanning 20 m with bolted connections.",
    specs: [
      { label: "Area", value: "1,500 m²" },
      { label: "Span", value: "20 m steel portal frame" },
      { label: "Columns", value: "Universal beams" },
      { label: "Lattice", value: "Tata 310 RHS/SHS" },
      { label: "Connections", value: "Bolted" },
    ],
    photos: 3,
    alt: "Inside the Pai Kane shed at Banda, looking up at the steel roof",
    featured: true,
    published: true,
    note: "Merged: old-site 'Factory for Pai Kane' and 'Shed at Banda for Pai Kane and Group'.",
  },
  {
    slug: "industrial-shed-corlim-idc",
    name: "Industrial Shed, Corlim IDC",
    location: "Corlim, Goa",
    sectors: ["industrial-manufacturing", "warehousing-logistics"],
    summary: "A steel industrial shed on a plot in the Corlim industrial estate.",
    photos: 2,
    alt: "Render of the industrial shed at Corlim IDC",
    published: true,
  },
  {
    slug: "goa-sincters-verna-idc",
    name: "Industrial Building for Goa Sincters",
    location: "Verna IDC, Goa",
    client: "Goa Sincters",
    sectors: ["industrial-manufacturing"],
    summary: "A steel-framed industrial building in the Verna industrial estate.",
    photos: 1,
    alt: "Steel frame of the Goa Sincters industrial building at Verna",
    published: true,
  },
  {
    slug: "binani-hvac-plant-colvale",
    name: "HVAC Plant at Binani",
    location: "Colvale, Goa",
    client: "Binani",
    sectors: ["industrial-manufacturing"],
    summary: "Structure for an HVAC plant at the Binani works in Colvale.",
    photos: 1,
    alt: "HVAC plant structure under construction at Colvale",
    published: true,
  },
  {
    slug: "radiology-roof-gmc",
    name: "Roof over Radiology Department, GMC",
    location: "Goa Medical College, Bambolim",
    sectors: ["commercial-institutional"],
    summary: "A structural roof over the radiology department at Goa Medical College.",
    photos: 2,
    alt: "Steel roof over the radiology department at Goa Medical College",
    published: true,
    note: "Merged: old-site 'Roof over radiology dept' and 'Structural Roof for Radiology Department, GMC'.",
  },
  {
    slug: "bungalow-roof-ribandar",
    name: "Bungalow Roof for Arch. Roheet Hede",
    location: "Ribandar, Goa",
    architect: "Roheet Hede",
    sectors: ["villas-residences"],
    summary: "A structural steel roof for a bungalow designed by architect Roheet Hede.",
    photos: 2,
    alt: "Aerial view of the steel roof frame on the Ribandar bungalow",
    published: true,
    note: "Old-site text for this project was copied from the Vizag stack tower; description rewritten.",
  },
  {
    slug: "mvr-structural-roof-bambolim",
    name: "Structural Roof for MVR",
    location: "Bambolim, Goa",
    client: "MVR",
    sectors: ["commercial-institutional"],
    summary: "A structural steel roof for MVR at Bambolim.",
    photos: 1,
    alt: "Steel roof trusses for MVR at Bambolim",
    published: true,
  },
  {
    slug: "guest-house-bogmalo",
    name: "Guest House",
    location: "Bogmalo, Goa",
    sectors: ["villas-residences"],
    summary: "Structural design for a guest house at Bogmalo.",
    photos: 1,
    alt: "Guest house at Bogmalo",
    published: true,
  },
  {
    slug: "karaswada-roof",
    name: "Karaswada Roof",
    location: "Karaswada, Goa",
    sectors: ["commercial-institutional"],
    summary: "A steel roof structure at Karaswada.",
    photos: 1,
    alt: "Steel roof at Karaswada",
    published: true,
    note: "Confirm client and building type.",
  },
  {
    slug: "lester-house-candolim",
    name: "Lester House",
    location: "Candolim, Goa",
    architect: "Lester",
    sectors: ["villas-residences"],
    summary: "A multi-storey private residence in Candolim.",
    photos: 1,
    alt: "Lester House in Candolim",
    published: true,
  },
  {
    slug: "hede-roof",
    name: "Hede Roof",
    location: "Goa",
    architect: "Roheet Hede",
    sectors: ["villas-residences"],
    summary: "A roof structure for a residence designed by architect Roheet Hede.",
    photos: 1,
    alt: "Architectural render of the residence by Roheet Hede & Associates",
    renders: true,
    published: true,
    note: "May be the same job as 'Bungalow Roof for Arch. Roheet Hede'; confirm.",
  },
  {
    slug: "saptkoteshwar",
    name: "Saptkoteshwar",
    location: "Saptkoteshwar, Goa",
    sectors: ["commercial-institutional"],
    summary: "Structural work at Saptkoteshwar.",
    photos: 1,
    alt: "Single-storey building with a tiled roof at Saptkoteshwar",
    published: true,
    note: "Confirm building type and scope.",
  },
  {
    slug: "residence-thivim",
    name: "Residence at Thivim",
    location: "Thivim, Goa",
    sectors: ["villas-residences"],
    summary: "Slab and frame design for a private residence at Thivim.",
    photos: 1,
    alt: "Slab reinforcement on the Thivim residence",
    published: true,
  },
  {
    slug: "residence-candolim",
    name: "Residence at Candolim",
    location: "Candolim, Goa",
    sectors: ["villas-residences"],
    summary: "Foundations and frame for a residential building in Candolim.",
    photos: 1,
    alt: "Foundations of a residential building in Candolim",
    published: true,
  },
  {
    slug: "ravindra-bhavan",
    name: "Ravindra Bhavan",
    location: "Goa",
    sectors: ["commercial-institutional"],
    summary: "Structural work at Ravindra Bhavan.",
    photos: 1,
    alt: "Steel and concrete frame at Ravindra Bhavan",
    published: true,
    note: "Confirm which Ravindra Bhavan and the scope.",
  },
  {
    slug: "sherwyns-house-bastora",
    name: "Sherwyn's House",
    location: "Bastora, Goa",
    sectors: ["villas-residences"],
    summary: "A private residence at Bastora.",
    photos: 3,
    alt: "Sherwyn's House at Bastora under construction",
    published: true,
  },
  {
    slug: "swimming-pool-design",
    name: "Swimming Pool",
    location: "Goa",
    sectors: ["villas-residences"],
    summary: "Design of a reinforced concrete swimming pool: a liquid retaining structure.",
    photos: 1,
    alt: "Reinforcement for a swimming pool shell",
    published: true,
  },
  {
    slug: "campal-pool-roof-refurbishment",
    name: "Swimming Pool Roof Refurbishment",
    location: "Campal, Panaji, Goa",
    sectors: ["commercial-institutional", "rehabilitation-retrofitting"],
    summary: "Fabrication drawings for the refurbishment of an existing swimming pool roof.",
    scope: "Fabrication drawings: steel roof with rafters, purlins and roofing sheets",
    photos: 1,
    alt: "Existing swimming pool roof at Campal",
    published: true,
  },
];

export const projects = all.filter((p) => p.published);

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectPhotos(p: Project) {
  return Array.from({ length: p.photos }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return {
      src: `/images/projects/${p.slug}/${n}.jpg`,
      alt: i === 0 ? p.alt : `${p.name}, ${p.renders && i < p.photos - 1 ? "render" : "photo"} ${i + 1}`,
    };
  });
}

/** Photos split into the finished project and the construction stage. */
export function projectPhotoSets(p: Project) {
  const all = projectPhotos(p);
  const during = new Set(p.construction ?? []);
  return {
    final: all.filter((_, i) => !during.has(i + 1)),
    construction: all.filter((_, i) => during.has(i + 1)),
  };
}

export function projectCover(p: Project) {
  return `/images/projects/${p.slug}/01.jpg`;
}

export function projectsInSector(sector: SectorSlug) {
  return projects.filter((p) => p.sectors.includes(sector));
}
