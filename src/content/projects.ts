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

/**
 * Longer engineering write-up. For KIA, Mandrem, Latambarcem and King's Mansion
 * this is the client's own text from the case study documents (headline and
 * intro come from "Website & Company Profile Content"). Do not reword it.
 */
export type CaseStudy = {
  headline: string;
  /** Paragraphs under the headline. */
  intro: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  expertise?: string[];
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
    sectors: ["commercial"],
    summary:
      "Structural design of an automobile showroom with a 34-metre column-free span, comprising RCC construction up to plinth level and a structural steel superstructure above.",
    scope: "Structural design",
    specs: [
      { label: "Site", value: "AB Motor Park, Verna Airport Road, Sancoale" },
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
      headline: "Spanning 34 Metres: Engineering Beyond Conventional Limits",
      intro: [
        "The KIA Motors showroom in Verna presented a unique engineering challenge — achieving a 34-metre column-free span within a restricted structural depth.",
        "Formscape Global developed a portal frame system incorporating Tata YST 310 tubular steel trusses and Jindal universal beam columns, supported on an RCC substructure.",
        "The solution demonstrates our expertise in long-span steel engineering, structural optimisation and the integration of complex architectural requirements with practical engineering solutions.",
      ],
      challenges: [
        "Achieving a 34-metre clear span without intermediate columns",
        "Accommodating a restricted truss depth",
        "Maintaining architectural requirements while achieving structural efficiency",
      ],
      solutions: [
        "Adopted a steel portal frame system to achieve the required long span",
        "Designed roof trusses using Tata YST 310 tubular steel sections",
        "Utilised Jindal universal beam sections for steel columns",
        "Developed a structural configuration to accommodate the restricted truss depth",
      ],
      results: [
        "Unobstructed showroom space across the 34-metre span",
        "Structural solution accommodating architectural depth restrictions",
        "Greater flexibility in showroom planning and vehicle display",
      ],
      expertise: [
        "Long-span structural steel design",
        "Portal frame engineering",
        "Tubular truss design",
        "Structural optimisation",
        "Hybrid RCC and steel construction",
        "Architectural integration",
      ],
    },
    published: true,
    note: "The Drive subfolder 'Not to be used' holds photos the client does not want published.",
  },
  {
    slug: "isprava-mandrem",
    name: "Mandrem Estates and Villas",
    location: "Mandrem, Goa",
    client: "Isprava",
    architect: "Studio Bemodio and Broadway Malyan",
    sectors: ["residential"],
    summary:
      "Structural engineering consultancy for Isprava's luxury residential development in Mandrem, comprising 5 estates and 10 villas, each with a private swimming pool and an external spiral staircase.",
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
      headline: "Engineering Excellence on Challenging Terrain",
      intro: [
        "Isprava’s luxury residential development in Mandrem, Goa, comprising five estates and ten villas, presented complex engineering challenges ranging from sloping terrain and overlapping foundations to high retaining walls, swimming pools over backfilled soil and architecturally demanding steel staircases.",
        "Formscape Global addressed these challenges through structural optimisation, combined foundations, L-shaped retaining walls, dedicated RCC framing systems for swimming pools and customised single-flight steel staircases.",
        "The project reflects our expertise in value engineering, material optimisation and delivering efficient, practical structural solutions while preserving architectural intent.",
      ],
      challenges: [
        "Sloping terrain: Accommodating significant variations in ground levels across the development",
        "Overlapping foundations: Resolving conflicts between adjacent isolated footings",
        "High retaining walls: Designing retaining structures exceeding 8 metres in height",
        "Property boundary restrictions: Designing retaining wall foundations without encroaching into adjoining plots",
        "Swimming pools on backfilled soil: Addressing potential differential settlement and structural stability concerns",
        "Internal MS staircases: Designing single-flight mild steel staircases for all five estates while satisfying structural and architectural requirements",
        "Structural optimisation: Rationalising concrete and reinforcement steel quantities without compromising structural performance",
      ],
      solutions: [
        "Structural optimisation: Optimised structural elements for efficient utilisation of concrete and reinforcement steel",
        "Combined foundations: Introduced combined footings wherever isolated foundations overlapped, simplifying foundation layout and construction",
        "L-shaped retaining walls: Designed L-shaped RCC retaining walls with one-sided foundations to accommodate property boundary restrictions without encroaching into adjacent plots",
        "Swimming pool support: Introduced dedicated RCC footing–column–beam–slab systems to support swimming pools independently of the backfilled soil, mitigating differential settlement risks",
        "Internal MS staircases: Designed single-flight mild steel staircases using optimised structural steel members that satisfy structural requirements and complement the architectural intent",
        "Terrain-sensitive design: Developed structural systems accommodating varying site levels while preserving the architectural configuration",
      ],
      results: [
        "Efficient utilisation of concrete and reinforcement steel",
        "Simplified foundation layouts and construction",
        "Retaining wall solutions within property boundaries",
        "Mitigation of differential settlement risks for swimming pools",
        "Structural steel staircases integrated with architectural aesthetics",
        "Practical and efficient engineering solutions for challenging terrain",
        "Preservation of architectural intent",
      ],
      expertise: [
        "Structural Optimisation",
        "Value Engineering",
        "Complex Foundation Design",
        "Retaining Wall Engineering",
        "Structural Steel Design",
        "Material Optimisation",
        "Architectural Integration",
        "Constructability",
      ],
    },
    published: true,
    note: "Photos: Carino, Fresca, Azora and Clara villas.",
  },
  {
    slug: "latambarcem-brewery-bicholim",
    name: "Latambarcem Brewers",
    location: "Bicholim, Goa",
    client: "Latambarcem Brewers",
    architect: "Roheet Hede & Associates",
    sectors: ["industrial"],
    summary:
      "Formscape Global's first industrial project: the structural design of a brewery facility of approximately 2,500 m², retaining and retrofitting part of the existing building.",
    scope: "Structural design and retrofitting",
    specs: [
      { label: "Built-up area", value: "Approx. 2,500 m²" },
      { label: "Span", value: "18 m steel portal frame" },
      { label: "Columns", value: "Jindal universal beams" },
      { label: "Lattice", value: "Tata YST 310 tubular sections" },
      { label: "Connections", value: "Bolted" },
    ],
    photos: 15,
    construction: [2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15],
    alt: "Finished brewery building at Bicholim with a glazed steel-framed facade",
    featured: true,
    caseStudy: {
      headline: "Engineering More with Less: Designing for Speed and Efficiency",
      intro: [
        "Latambarcem Brewers marked Formscape Global's entry into industrial structural engineering.",
        "Spread across approximately 2,500 m², the project presented a unique challenge — developing a lightweight, steel-efficient industrial facility while retaining part of the existing building and accelerating construction.",
        "Formscape Global adopted a hybrid RCC and steel structural system, incorporating portal frames designed using Tata YST 310 tubular steel sections and Jindal universal beams. A bolted connection system facilitated efficient assembly, while detailed shop drawings assisted the on-site fabrication team in executing the design.",
        "The existing roof was retrofitted, allowing valuable structural assets to be retained rather than completely demolished.",
        "The project demonstrates our ability to integrate structural optimisation, value engineering, adaptive reuse and construction efficiency, bridging the gap between engineering design and on-site execution.",
      ],
      challenges: [
        "Achieving a lightweight structural steel system",
        "Optimising steel consumption and construction costs",
        "Retaining and retrofitting part of the existing structure",
        "Accelerating the construction process",
        "Ensuring ease of on-site fabrication and erection",
        "Integrating new and existing structural systems",
      ],
      solutions: [
        "Adopted a hybrid structural system comprising RCC construction up to plinth level and a structural steel superstructure above to accelerate construction",
        "Designed steel portal frames using Tata YST 310 tubular steel sections and Jindal universal beams",
        "Adopted a bolted connection system to facilitate efficient assembly and erection",
        "Retained part of the existing building and retrofitted its roof structure",
        "Optimised structural configurations to minimise steel consumption",
        "Assisted the on-site fabrication team with detailed shop drawings to facilitate accurate fabrication and smooth execution",
        "Worked closely with the fabrication team to translate structural design into practical construction solutions",
      ],
      results: [
        "Lightweight and material-efficient structural system",
        "Faster construction through hybrid RCC and steel construction",
        "Ease of fabrication, assembly and erection through bolted connections",
        "Reduced demolition and reconstruction requirements",
        "Effective utilisation of existing structural assets",
        "Improved coordination between structural design and on-site execution",
        "Practical and economical engineering solutions",
      ],
      expertise: [
        "Industrial structural engineering",
        "Portal frame engineering",
        "Lightweight structural steel design",
        "Bolted connection design",
        "Hybrid RCC and steel construction",
        "Structural optimisation",
        "Structural retrofitting and adaptive reuse",
        "Shop drawing and fabrication assistance",
        "Value engineering",
      ],
    },
    published: true,
    note: "Old site gave 1,200 m² and bolted / welded connections; the client's case study gives approx. 2,500 m² and bolted. Case study used.",
  },
  {
    slug: "kings-mansion-candolim",
    name: "King's Mansion Resort",
    location: "Candolim, Goa",
    client: "JMJ Group",
    architect: "Gauravi Creations",
    sectors: ["hospitality"],
    summary:
      "Structural redevelopment of an existing luxury estate into a 48-key resort, involving the retention, retrofitting and strengthening of existing buildings alongside new RCC structures.",
    scope: "Redesign, retrofitting and extension",
    specs: [{ label: "Size", value: "48 keys" }],
    photos: 10,
    construction: [4, 5, 6, 7, 8, 9, 10],
    alt: "King's Mansion resort in Candolim after its redevelopment",
    featured: true,
    caseStudy: {
      headline: "Reimagining an Iconic Landmark Through Structural Engineering",
      intro: [
        "Once the private residence of Vijay Mallya, the iconic Kingfisher Villa in Candolim has been reimagined as King's Mansion, a 48-key luxury beachfront resort by JMJ Group.",
        "The project presented Formscape Global with a unique engineering challenge — transforming an existing landmark while preserving valuable structural assets and accommodating new architectural requirements.",
        "Our engineering team designed new RCC structures between existing buildings, resolved complex foundation conflicts and accommodated essential underground infrastructure within restricted spaces.",
        "Through structural steel load-transfer systems, retrofitting, strengthening and selective reconstruction, we enabled new architectural possibilities while retaining existing structures wherever feasible.",
        "The project showcases Formscape Global's expertise in structural transformation, complex foundation engineering, adaptive reuse and value engineering.",
        "Preserving the past. Engineering the future.",
      ],
      challenges: [
        "Designing new structures between existing buildings",
        "Resolving overlapping new and existing footings",
        "Accommodating underground water tanks, septic tanks and soak pits within restricted spaces",
        "Removing existing load-bearing walls while maintaining structural stability",
        "Retrofitting and strengthening existing buildings",
        "Integrating additional RCC guest rooms with existing structures",
        "Identifying structures suitable for retention, demolition and reconstruction",
      ],
      solutions: [
        "Developed foundation layouts to resolve conflicts between new and existing footings",
        "Optimised structural layouts to accommodate underground water tanks, septic tanks and soak pits",
        "Designed structural steel load-transfer systems to facilitate the removal of existing load-bearing walls",
        "Retrofitted and strengthened existing structural elements to accommodate revised architectural requirements",
        "Designed additional guest rooms using RCC construction",
        "Adopted selective demolition and reconstruction wherever necessary",
        "Integrated newly designed structural systems with retained buildings",
      ],
      results: [
        "Preservation and effective utilisation of existing structural assets",
        "Greater architectural flexibility through the removal of load-bearing walls",
        "Creation of additional hospitality spaces within an existing development",
        "Efficient accommodation of underground infrastructure within restricted spaces",
        "Reduced requirement for complete demolition and reconstruction",
        "Effective integration of new and existing structural systems",
        "Transformation of an iconic private residence into a luxury hospitality destination",
      ],
      expertise: [
        "Hospitality structural engineering",
        "Structural retrofitting and rehabilitation",
        "Structural strengthening",
        "Structural steel load-transfer systems",
        "Complex foundation engineering",
        "RCC and structural steel design",
        "Adaptive reuse of existing structures",
        "Structural optimisation",
        "Value engineering",
        "Architectural and infrastructure integration",
      ],
    },
    published: true,
    note: "Text is the document's 'Website & Company Profile Content' section. Its separate 'Project History' section (bank auctions, buyer, sale price) is left out on purpose.",
  },
  {
    slug: "caculo-mall-roof-panaji",
    name: "Caculo Mall Structural Roof",
    location: "Panaji, Goa",
    client: "Caculo Group",
    sectors: ["commercial"],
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
    sectors: ["industrial"],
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
    sectors: ["infrastructure"],
    summary: "Analysis and design of a 30 m steel stack tower for dead load and cyclonic wind loads.",
    specs: [
      { label: "Height", value: "30 m" },
      { label: "Design loads", value: "Dead load, cyclonic wind" },
    ],
    caseStudy: {
      headline: "30 metres tall, designed for cyclonic wind.",
      intro: [
        "The port sits on a cyclone-prone coast. The tower had to stay light while standing 30 m high in those winds.",
      ],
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
    sectors: ["residential"],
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
    sectors: ["industrial"],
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
    sectors: ["residential"],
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
    sectors: ["industrial"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["industrial"],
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
      intro: [
        "Yanni Infra Projects needed an economical warehouse with an open floor. The design brought the steel weight below that of a pre-engineered building.",
      ],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["industrial"],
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
    sectors: ["industrial"],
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
    sectors: ["residential"],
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
    sectors: ["infrastructure"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["industrial"],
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
    sectors: ["industrial"],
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
    sectors: ["industrial"],
    summary: "Structure for an HVAC plant at the Binani works in Colvale.",
    photos: 1,
    alt: "HVAC plant structure under construction at Colvale",
    published: false,
  },
  {
    slug: "radiology-roof-gmc",
    name: "Roof over Radiology Department, GMC",
    location: "Goa Medical College, Bambolim",
    sectors: ["institutional"],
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
    sectors: ["residential"],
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
    sectors: ["commercial"],
    summary: "A structural steel roof for MVR at Bambolim.",
    photos: 1,
    alt: "Steel roof trusses for MVR at Bambolim",
    published: false,
  },
  {
    slug: "guest-house-bogmalo",
    name: "Guest House",
    location: "Bogmalo, Goa",
    sectors: ["hospitality"],
    summary: "Structural design for a guest house at Bogmalo.",
    photos: 1,
    alt: "Guest house at Bogmalo",
    published: false,
  },
  {
    slug: "karaswada-roof",
    name: "Karaswada Roof",
    location: "Karaswada, Goa",
    sectors: ["commercial"],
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
    sectors: ["residential"],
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
    sectors: ["residential"],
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
    sectors: ["institutional"],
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
    sectors: ["residential"],
    summary: "Slab and frame design for a private residence at Thivim.",
    photos: 1,
    alt: "Slab reinforcement on the Thivim residence",
    published: false,
  },
  {
    slug: "residence-candolim",
    name: "Residence at Candolim",
    location: "Candolim, Goa",
    sectors: ["residential"],
    summary: "Foundations and frame for a residential building in Candolim.",
    photos: 1,
    alt: "Foundations of a residential building in Candolim",
    published: false,
  },
  {
    slug: "ravindra-bhavan",
    name: "Ravindra Bhavan",
    location: "Goa",
    sectors: ["government-public"],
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
    sectors: ["residential"],
    summary: "A private residence at Bastora.",
    photos: 3,
    alt: "Sherwyn's House at Bastora under construction",
    published: true,
  },
  {
    slug: "swimming-pool-design",
    name: "Swimming Pool",
    location: "Goa",
    sectors: ["residential"],
    summary: "Design of a reinforced concrete swimming pool: a liquid retaining structure.",
    photos: 1,
    alt: "Reinforcement for a swimming pool shell",
    published: false,
  },
  {
    slug: "campal-pool-roof-refurbishment",
    name: "Swimming Pool Roof Refurbishment",
    location: "Campal, Panaji, Goa",
    sectors: ["government-public"],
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
