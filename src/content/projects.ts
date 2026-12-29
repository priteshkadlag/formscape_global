// Project portfolio. Sources: the project list on formscapeglobal.com and the
// client's "Project Photos" Drive folder (Nov 2026, updated 29 Dec 2026). Photos live in
// /public/images/projects/<slug>/01.jpg, 02.jpg, ... (01 is the cover).
//
// Several entries on the old site described the same job under two names
// (e.g. "Serraulim Villa" and "7 Row Villas, Serraulim"). They are merged here;
// each merge is noted in `note` so the client can confirm it.
//
// `published: false` hides a project everywhere (listing, detail page, sitemap).
// Projects with a single photo and no specs or scope are hidden until the client
// supplies more (29 Dec 2026).
//
// Final vs construction photos: when Nayan sends the "Final" and "Construction"
// sets, add them to the project folder and list the construction-stage photo
// numbers in `construction` (e.g. [6, 7, 8]). The project page then shows two
// galleries, "Completed" and "During construction". Without it, one gallery.

import type { SectorSlug } from "./sectors";

export type Spec = { label: string; value: string };

/** Longer engineering write-up, from the case study documents the client supplies. */
export type CaseStudy = {
  headline: string;
  intro: string;
  challenges: string[];
  solutions: string[];
  results: string[];
};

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
  /** Numbers of the photos that are renders, not site photos (1 = 01.jpg). */
  renders?: number[];
  caseStudy?: CaseStudy;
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
    client: "ADC Kia (Automotiveis De Cristal)",
    sectors: ["commercial-institutional"],
    summary:
      "Structural design of a car showroom with a 34 m column-free span: concrete up to plinth level, and a steel portal frame with tubular roof trusses above.",
    scope: "Structural design",
    specs: [
      { label: "Built-up area", value: "1,300 m²" },
      { label: "Span", value: "34 m, column-free" },
      { label: "Trusses", value: "Tata YST 310 tubular sections" },
      { label: "Columns", value: "Jindal universal beams" },
      { label: "Year", value: "2019" },
    ],
    photos: 4,
    construction: [3, 4],
    alt: "Completed KIA Motors showroom at Verna with its red fascia and glazed front",
    featured: true,
    caseStudy: {
      headline: "34 metres without a column.",
      intro:
        "The architecture called for an open showroom floor and left little depth for the roof structure. Both had to be solved in the same frame.",
      challenges: [
        "A 34 m clear span with no intermediate columns",
        "Restricted depth for the roof trusses",
        "Architectural requirements to be met without losing structural efficiency",
      ],
      solutions: [
        "Steel portal frame system for the long span",
        "Roof trusses in Tata YST 310 tubular sections",
        "Columns in Jindal universal beam sections",
        "Reinforced concrete construction up to plinth level",
      ],
      results: [
        "Unobstructed showroom floor across the full 34 m",
        "Trusses that fit the depth the architecture allowed",
        "More freedom in planning the showroom and displaying vehicles",
      ],
    },
    published: true,
    note: "Client name spelled as in the case study document; confirm the spelling. The Drive subfolder 'Not to be used' holds photos the client does not want published.",
  },
  {
    slug: "isprava-mandrem",
    name: "Mandrem Estates and Villas",
    location: "Mandrem, Goa",
    client: "Isprava",
    architect: "Studio Bemodio and Broadway Malyan",
    sectors: ["villas-residences"],
    summary:
      "Five estates and ten villas on a sloping site in Mandrem, each with its own swimming pool, with retaining walls more than 8 m high.",
    scope: "Structural design",
    specs: [
      { label: "Size", value: "5 estates and 10 villas" },
      { label: "Retaining walls", value: "Over 8 m high" },
      { label: "Year", value: "2025" },
    ],
    photos: 12,
    construction: [12],
    alt: "Hillside villas at Mandrem with swimming pools raised above the slope",
    featured: true,
    caseStudy: {
      headline: "Fifteen homes on a hillside.",
      intro:
        "The plots fall steeply, sit close to their boundaries and carry a swimming pool each. Most of the engineering went into the ground: foundations, retaining walls and pool supports.",
      challenges: [
        "Large changes in ground level across the site",
        "Overlapping footings between neighbouring columns",
        "Retaining walls over 8 m high, with foundations that could not cross the plot boundary",
        "Swimming pools on backfilled soil, at risk of uneven settlement",
        "Single-flight steel staircases inside all five estates",
      ],
      solutions: [
        "Combined footings wherever isolated footings overlapped",
        "L-shaped concrete retaining walls with one-sided foundations",
        "A separate concrete frame under each pool, so it does not rest on the backfill",
        "Steel staircases sized to suit both the structure and the architecture",
      ],
      results: [
        "Efficient use of concrete and reinforcement steel",
        "Simpler foundation layouts",
        "Retaining walls kept inside the property line",
        "The architectural design preserved",
      ],
    },
    published: true,
    note: "Photos: Carino, Fresca, Azora and Clara villas. Architect names as spelled in the case study; confirm.",
  },
  {
    slug: "latambarcem-brewery-bicholim",
    name: "Latambarcem Breweries",
    location: "Bicholim, Goa",
    client: "Latambarcem Breweries Pvt. Ltd.",
    architect: "Roheet Hede & Associates",
    sectors: ["industrial-manufacturing", "rehabilitation-retrofitting"],
    summary:
      "An old industrial building converted into a working brewery of about 2,500 m². New 18 m steel portal frames were combined with parts of the existing building, which were kept and retrofitted.",
    scope: "Structural design and retrofitting",
    specs: [
      { label: "Built-up area", value: "Approx. 2,500 m²" },
      { label: "Span", value: "18 m steel portal frame" },
      { label: "Columns", value: "Jindal universal beams" },
      { label: "Lattice", value: "Tata YST 310 tubular sections" },
      { label: "Connections", value: "Bolted" },
    ],
    photos: 12,
    construction: [2, 3, 4, 5, 6, 7, 10, 11, 12],
    alt: "Finished brewery building at Bicholim with a glazed steel-framed facade",
    featured: true,
    caseStudy: {
      headline: "Lighter steel, faster construction.",
      intro:
        "This was our first industrial project. The client wanted a light, steel-efficient structure that could be built quickly, while keeping part of the old building.",
      challenges: [
        "Keeping steel consumption and construction cost low",
        "Retaining and retrofitting part of the existing building",
        "Joining new and existing structural systems",
        "Simple fabrication and erection on site",
      ],
      solutions: [
        "Concrete up to plinth level with a steel superstructure above",
        "Portal frames in Tata YST 310 tubular sections and Jindal universal beams",
        "Bolted connections for quicker assembly",
        "Existing roof structure retrofitted",
        "Detailed shop drawings for the fabrication team on site",
      ],
      results: [
        "A lightweight, material-efficient structure",
        "Less demolition and rebuilding",
        "Closer coordination between design and site",
      ],
    },
    published: true,
    note: "Old site gave 1,200 m² and bolted / welded connections; the client's case study gives approx. 2,500 m² and bolted. Case study used.",
  },
  {
    slug: "kings-mansion-candolim",
    name: "Kings Mansion Resort",
    location: "Candolim, Goa",
    client: "JMJ Group",
    architect: "Gauravi Creations",
    sectors: ["hospitality", "rehabilitation-retrofitting"],
    summary: "A private beachfront villa in Candolim turned into a 48-key resort, by strengthening the existing buildings and adding new concrete structures between them.",
    scope: "Redesign, retrofitting and extension",
    specs: [{ label: "Size", value: "48 keys" }],
    photos: 9,
    construction: [4, 5, 6, 7, 8, 9],
    alt: "Kings Mansion resort in Candolim after its redevelopment",
    featured: true,
    caseStudy: {
      headline: "A villa becomes a 48-key resort.",
      intro:
        "The property, formerly known as Kingfisher Villa, was redeveloped as a beachfront resort. We designed the structure for the change of use, keeping existing buildings wherever feasible.",
      challenges: [
        "New structures to be built between existing buildings",
        "New footings overlapping existing ones",
        "Load-bearing walls to be removed without losing stability",
        "Water tanks, septic tanks and soak pits to fit in tight spaces",
      ],
      solutions: [
        "Foundation layouts that resolve the clashes between old and new footings",
        "Structural steel load-transfer systems in place of load-bearing walls",
        "Existing members retrofitted and strengthened",
        "Additional guest rooms in reinforced concrete",
        "Demolition and rebuilding only where necessary",
      ],
      results: [
        "Existing buildings kept in use instead of full demolition",
        "More freedom for the architect once the walls were removed",
        "Extra guest rooms within an already built-up site",
      ],
    },
    published: true,
    note: "The case study document also covers the property's ownership history (named individuals, auctions, sale price). Left out on purpose; confirm before adding.",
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
    photos: 10,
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
    caseStudy: {
      headline: "30 metres tall, designed for cyclonic wind.",
      intro:
        "The port sits on a cyclone-prone coast. The tower had to stay light while standing 30 m high in those winds.",
      challenges: ["A height of 30 m", "Cyclonic wind loads", "A lightweight structure"],
      solutions: ["High-strength tubular box sections"],
      results: ["Fast, efficient construction", "The project was completed early"],
    },
    photos: 2,
    alt: "30 m lattice exhaust stack tower at Visakhapatnam Port",
    featured: true,
    published: true,
  },
  {
    slug: "isprava-reis-magos",
    name: "Estates at Reis Magos",
    location: "Reis Magos, Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "Private estates above the Mandovi river, with long cantilevered terraces and infinity pools, shown from concrete frame to completion.",
    photos: 11,
    construction: [8, 9, 10, 11],
    alt: "Completed estate at Reis Magos with cantilevered terraces above a pool",
    featured: true,
    published: true,
    note: "Photos: Estate de Terrosa, Estate de Alta Marea and construction stage. Estate de Mar folder has landscape shots only, not used. Confirm architect and scope.",
  },
  {
    slug: "pai-kane-shed-8400-banda",
    name: "Pai Kane Industrial Shed, 8,400 m²",
    location: "Banda, Maharashtra",
    client: "Pai Kane Group",
    sectors: ["industrial-manufacturing", "warehousing-logistics"],
    summary:
      "An 8,400 m² steel-framed industrial shed on the Pai Kane campus at Banda.",
    specs: [
      { label: "Area", value: "8,400 m²" },
    ],
    photos: 2,
    alt: "Completed 8,400 m² Pai Kane shed at Banda",
    featured: true,
    published: true,
    note: "Location taken from photo GPS (same campus as the 1,500 m² shed).",
  },
  {
    slug: "wadi-house-siolim",
    name: "Wadi House",
    location: "Siolim, Goa",
    client: "Zedpoint Homes",
    sectors: ["villas-residences"],
    summary: "A completed two-storey private villa with a pool in Siolim, built on an RCC frame.",
    specs: [
      { label: "Built-up area", value: "4,036 sq ft" },
      { label: "Site area", value: "5,382 sq ft" },
    ],
    photos: 14,
    alt: "Completed Wadi House in Siolim, a white two-storey villa behind a gated wall",
    renders: [9, 10, 11, 12],
    featured: true,
    published: true,
    note: "Merged: old-site 'Villa at Siolim' (same render) with Drive 'wadi house, Siolim'. Areas are from the Zed Point brochure.",
  },
  {
    slug: "planet-hollywood-utorda",
    name: "Planet Hollywood Beach Resort",
    location: "Utorda, Goa",
    client: "Planet Hollywood Goa",
    sectors: ["hospitality"],
    summary: "Steel-framed structures at the Planet Hollywood beach resort site in Utorda.",
    photos: 9,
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
    slug: "isprava-alvora",
    name: "Alvora Villas",
    location: "Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "Three-storey villas in rows, each with double-height living spaces, a garden and a private pool.",
    photos: 9,
    alt: "Three-storey Alvora villa seen across its private pool",
    published: true,
    note: "Confirm location, architect and scope: the Drive folder has photos only.",
  },
  {
    slug: "isprava-amora",
    name: "Amora Villas",
    location: "Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "Villas with clay-tiled pitched roofs arranged around a central pool court.",
    photos: 10,
    alt: "Aerial view of an Amora villa with tiled roofs around a pool court",
    published: true,
    note: "Confirm location, architect and scope: the Drive folder has photos only.",
  },
  {
    slug: "isprava-calisto",
    name: "Calisto Villas",
    location: "Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "Two-storey villas with arched openings, high ceilings and tiled roofs, set in a wooded site.",
    photos: 10,
    alt: "Calisto villa with arched windows beside its pool",
    published: true,
    note: "Confirm location, architect and scope: the Drive folder has photos only.",
  },
  {
    slug: "isprava-beleza",
    name: "Beleza Villas",
    location: "Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "Two-storey villas with colonnaded verandahs, roof terraces and private pools.",
    photos: 10,
    alt: "Beleza villa with a colonnaded verandah facing its pool",
    published: true,
    note: "Confirm location, architect and scope: the Drive folder has photos only.",
  },
  {
    slug: "isprava-enia",
    name: "Enia Villas",
    location: "Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "Villas with gabled living pavilions, high ceilings and wide arched windows around a pool.",
    photos: 10,
    alt: "Enia villa with a gabled living pavilion beside its pool",
    published: true,
    note: "Confirm location, architect and scope: the Drive folder has photos only.",
  },
  {
    slug: "isprava-mila",
    name: "Mila Villas",
    location: "Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "Villas with column-lined verandahs, tiled roofs and large glazed openings on to the pool.",
    photos: 11,
    alt: "Mila villa with arched glazing and a tiled roof beside its pool",
    published: true,
    note: "Confirm location, architect and scope: the Drive folder has photos only.",
  },
  {
    slug: "isprava-vitalda",
    name: "Vitalda Serenity",
    location: "Goa",
    client: "Isprava",
    sectors: ["villas-residences"],
    summary:
      "A villa with an exposed pitched roof over the living room, a full-height arched window and a raised pool.",
    photos: 10,
    alt: "Vitalda Serenity villa with a raised pool and white arches",
    published: true,
    note: "Confirm location, architect and scope: the Drive folder has photos only.",
  },
  {
    slug: "anjuna-house",
    name: "Anjuna House",
    location: "Anjuna, Goa",
    sectors: ["villas-residences"],
    summary:
      "A private house with an open pavilion beside the pool, under an exposed pitched roof.",
    photos: 7,
    construction: [7],
    alt: "Anjuna House at dusk with its open pavilion lit beside the pool",
    published: true,
    note: "Confirm architect.",
  },
  {
    slug: "warehouse-insuli",
    name: "Warehouse, Insuli",
    location: "Insuli, Maharashtra",
    client: "Yanni Infra Projects Pvt. Ltd.",
    sectors: ["warehousing-logistics", "industrial-manufacturing"],
    summary:
      "A steel-framed warehouse with a 25 m clear span, designed to use as little steel as possible.",
    scope: "Structural design",
    specs: [
      { label: "Area", value: "1,000 m²" },
      { label: "Span", value: "25 m steel portal frame" },
    ],
    highlight: "8,000 kg of structural steel saved, worth about ₹10 lakh.",
    caseStudy: {
      headline: "25 metres clear, with less steel.",
      intro:
        "Yanni Infra Projects needed an economical warehouse with an open floor. The design brought the steel weight below that of a pre-engineered building.",
      challenges: ["A 25 m span at a low cost", "Steel consumption to be kept to a minimum", "Site visits needed at the right time"],
      solutions: [
        "A 25 m portal frame at 27 kg of steel per m², against 35 kg per m² for a pre-engineered building",
        "Regular site visits to settle issues before they held up the work",
      ],
      results: ["8,000 kg less structural steel", "A saving of about ₹10 lakh"],
    },
    photos: 3,
    construction: [3],
    alt: "Completed warehouse at Insuli with blue cladding",
    featured: true,
    published: true,
    note: "Figures from the case study in the company profile PDF.",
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
    location: "Verla, Goa",
    client: "Zedpoint Homes",
    sectors: ["villas-residences"],
    summary: "A development of 14 homes under barrel-vaulted concrete roofs, with an RCC frame on isolated footings and raft foundations.",
    photos: 13,
    alt: "Architectural render of Urvi, white homes with barrel-vaulted roofs",
    renders: [1, 2, 3],
    published: true,
    note: "Location and unit count from the Zed Point brochure. May be the same job as '14 Villas, Verla Canca' (also 14 units with vaulted roofs); confirm.",
  },
  {
    slug: "la-gaia-siolim",
    name: "La-Gaia",
    location: "Siolim, Goa",
    client: "Equiknox",
    sectors: ["villas-residences"],
    summary:
      "A development of private villas in Siolim with terraces and rooftop pools.",
    photos: 5,
    alt: "Architectural render of La-Gaia villas on a tree-lined lane in Siolim",
    renders: [1, 2, 3, 4],
    published: true,
    note: "Renders are from the Equiknox brochure. Confirm scope; add site photos once the structure is up.",
  },
  {
    slug: "pai-kane-shed-banda",
    name: "Pai Kane Industrial Shed, 1,500 m²",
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
    photos: 6,
    alt: "Inside the Pai Kane shed at Banda, looking up at the steel roof",
    featured: true,
    published: true,
    note: "Merged: old-site 'Factory for Pai Kane' and 'Shed at Banda for Pai Kane and Group'.",
  },
  {
    slug: "pai-kane-shed-800-banda",
    name: "Pai Kane Industrial Shed, 800 m²",
    location: "Banda, Maharashtra",
    client: "Pai Kane Group",
    sectors: ["industrial-manufacturing"],
    summary:
      "An 800 m² steel-framed industrial shed with crane girders along both sides.",
    specs: [
      { label: "Area", value: "800 m²" },
    ],
    photos: 2,
    alt: "Open end of the 800 m² Pai Kane shed showing its steel frame and crane girders",
    published: true,
    note: "Location taken from photo GPS (same campus as the 1,500 m² shed).",
  },
  {
    slug: "candolim-house",
    name: "Candolim House",
    location: "Candolim, Goa",
    sectors: ["villas-residences"],
    summary:
      "A two-storey private house with balconies, a roof terrace and a pergola.",
    photos: 1,
    alt: "Completed two-storey house in Candolim",
    published: true,
    note: "May be the finished stage of 'Residence at Candolim'; confirm.",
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
    slug: "farhan-house",
    name: "Farhan House",
    location: "Goa",
    sectors: ["villas-residences"],
    summary:
      "A multi-storey private residence with an RCC frame and arched openings.",
    photos: 4,
    alt: "Farhan House under construction with scaffolding around its concrete frame",
    published: true,
    note: "Confirm location, and the owner's consent to use the name.",
  },
  {
    slug: "gupta-house",
    name: "Gupta House",
    location: "Goa",
    sectors: ["villas-residences"],
    summary:
      "A two-storey private residence with a projecting upper floor and curved window openings.",
    photos: 4,
    alt: "Gupta House under construction with a projecting upper floor",
    published: true,
    note: "Drive folder: 'Rajesh Gupta House'. First name left out for privacy. Confirm location and consent.",
  },
  {
    slug: "rizwan-house",
    name: "Rizwan House",
    location: "Goa",
    sectors: ["villas-residences"],
    summary:
      "A private residence with gabled roofs and tall arched openings.",
    photos: 2,
    alt: "Rizwan House under construction, showing its gabled roofs",
    published: true,
    note: "Confirm location, and the owner's consent to use the name.",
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
    photos: 5,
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
    renders: [1],
    published: true,
    note: "Merged: old-site '14 Villa G+2, Verla canca' and 'Villas at Verla'. Photo 01 is a render.",
  },
  {
    slug: "industrial-shed-corlim-idc",
    name: "Industrial Shed, Corlim IDC",
    location: "Corlim, Goa",
    sectors: ["industrial-manufacturing", "warehousing-logistics"],
    summary: "A steel industrial shed on a plot in the Corlim industrial estate.",
    photos: 2,
    alt: "Render of the industrial shed at Corlim IDC",
    renders: [1],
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
    published: false,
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
    published: false,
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
    published: false,
  },
  {
    slug: "guest-house-bogmalo",
    name: "Guest House",
    location: "Bogmalo, Goa",
    sectors: ["villas-residences"],
    summary: "Structural design for a guest house at Bogmalo.",
    photos: 1,
    alt: "Guest house at Bogmalo",
    published: false,
  },
  {
    slug: "karaswada-roof",
    name: "Karaswada Roof",
    location: "Karaswada, Goa",
    sectors: ["commercial-institutional"],
    summary: "A steel roof structure at Karaswada.",
    photos: 1,
    alt: "Steel roof at Karaswada",
    published: false,
    note: "Confirm client and building type.",
  },
  {
    slug: "lester-house-candolim",
    name: "Lester House",
    location: "Candolim, Goa",
    architect: "Lester",
    sectors: ["villas-residences"],
    summary: "A multi-storey private residence in Candolim.",
    photos: 3,
    construction: [2, 3],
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
    renders: [1],
    published: false,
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
    published: false,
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
    published: false,
  },
  {
    slug: "residence-candolim",
    name: "Residence at Candolim",
    location: "Candolim, Goa",
    sectors: ["villas-residences"],
    summary: "Foundations and frame for a residential building in Candolim.",
    photos: 1,
    alt: "Foundations of a residential building in Candolim",
    published: false,
  },
  {
    slug: "ravindra-bhavan",
    name: "Ravindra Bhavan",
    location: "Goa",
    sectors: ["commercial-institutional"],
    summary: "Structural work at Ravindra Bhavan.",
    photos: 1,
    alt: "Steel and concrete frame at Ravindra Bhavan",
    published: false,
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
    published: false,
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
      alt: i === 0 ? p.alt : `${p.name}, ${p.renders?.includes(i + 1) ? "render" : "photo"} ${i + 1}`,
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
