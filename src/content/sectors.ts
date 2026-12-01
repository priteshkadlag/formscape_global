// Sector landing pages (brief: "Sectors" and "Portfolio" sheets).
// Sectors without approved project evidence stay `published: false` until the
// client confirms capability (brief: "Publish only where service capability verified").

export type SectorSlug =
  | "villas-residences"
  | "high-rise-redevelopment"
  | "hospitality"
  | "industrial-manufacturing"
  | "commercial-institutional"
  | "rehabilitation-retrofitting"
  | "warehousing-logistics"
  | "data-centres";

export type Sector = {
  slug: SectorSlug;
  name: string;
  /** Short label for filters and chips. */
  short: string;
  headline: string;
  intro: string;
  /** What we design in this sector. */
  design: string[];
  /** The buyer's concerns, and how the engineering answers them. */
  concerns: { title: string; body: string }[];
  services: string[];
  cta: string;
  published: boolean;
};

const all: Sector[] = [
  {
    slug: "villas-residences",
    name: "Luxury Villas & Residences",
    short: "Villas & residences",
    headline: "Structure that keeps the architecture intact.",
    intro:
      "Hillside plots, coastal air, long cantilevers and clean open spans. We work alongside the architect so the structure supports the design instead of reshaping it, from private villas to multi-villa developments.",
    design: [
      "Private villas and bungalows",
      "Row villas and villa developments",
      "Hybrid steel and RCC frames",
      "Steel roofs and pitched roof structures",
      "Swimming pools and water tanks",
      "Renovation of traditional Goan houses",
    ],
    concerns: [
      {
        title: "Architectural intent",
        body: "Slender members, open spans and cantilevers are planned with the architect from concept stage, not negotiated away at the end.",
      },
      {
        title: "Durability by the coast",
        body: "Cover, detailing and material choices account for Goa's humid, saline environment and heavy monsoon.",
      },
      {
        title: "Cost of the frame",
        body: "Alternative structural systems are compared so the villa gets an efficient frame, not an over-designed one.",
      },
    ],
    services: ["structural-design", "concrete-structures", "steel-structures", "liquid-retaining-structures"],
    cta: "Discuss your villa design",
    published: true,
  },
  {
    slug: "high-rise-redevelopment",
    name: "High-rise & Redevelopment",
    short: "High-rise",
    headline: "Taller buildings, leaner frames.",
    intro:
      "Lateral systems, transfer structures and foundation efficiency for multi-storey and redevelopment projects.",
    design: ["Shear wall and frame systems", "Transfer structures", "Foundation optimisation"],
    concerns: [
      { title: "Cost", body: "Structural systems compared for total cost, not just member size." },
      { title: "Coordination", body: "Structure planned around services and architecture early." },
      { title: "Constructability", body: "Details that can be built quickly and checked easily on site." },
    ],
    services: ["concrete-structures", "value-engineering", "proof-checking"],
    cta: "Discuss your high-rise project",
    published: false,
  },
  {
    slug: "hospitality",
    name: "Hotels & Hospitality",
    short: "Hospitality",
    headline: "Expand the resort without closing it.",
    intro:
      "Extensions, new blocks, long-span roofs and feasibility checks for hotels and resorts, planned around guests who are still on site.",
    design: [
      "Resort extensions and redesigns",
      "Additional floors on existing blocks",
      "Long-span steel roofs and canopies",
      "Pools and water features",
    ],
    concerns: [
      {
        title: "Minimal disruption",
        body: "Steel and prefabricated systems shorten work on site and keep the resort operating.",
      },
      {
        title: "Feasibility first",
        body: "Existing structures are assessed before an extension or extra floor is designed on top of them.",
      },
      {
        title: "Long spans",
        body: "Column-free halls, restaurants and pool decks designed in steel or composite systems.",
      },
    ],
    services: ["structural-design", "steel-structures", "proof-checking", "liquid-retaining-structures"],
    cta: "Request a feasibility review",
    published: true,
  },
  {
    slug: "industrial-manufacturing",
    name: "Industrial & Manufacturing",
    short: "Industrial",
    headline: "Plants and sheds designed around the process.",
    intro:
      "Portal frame sheds, manufacturing buildings, process structures, stack towers and machine foundations, for plant owners who need the building to fit the production line.",
    design: [
      "Steel portal frame sheds",
      "Manufacturing and process buildings",
      "Exhaust stack towers",
      "Machine foundations",
      "Plant expansions and conversions",
    ],
    concerns: [
      {
        title: "Production constraints",
        body: "Clear spans, crane loads and equipment layouts set the structural grid, not the other way round.",
      },
      {
        title: "Cost and speed",
        body: "Standard rolled sections, bolted connections and repeatable frames keep fabrication fast and economical.",
      },
      {
        title: "Wind and dynamic loads",
        body: "Towers and tall structures are designed for wind, including cyclonic wind on the east coast; machine foundations for vibration.",
      },
    ],
    services: ["steel-structures", "machine-foundations", "fabrication-drawings", "value-engineering"],
    cta: "Discuss your plant expansion",
    published: true,
  },
  {
    slug: "commercial-institutional",
    name: "Commercial & Institutional",
    short: "Commercial & institutional",
    headline: "Flexible floors, reliable delivery.",
    intro:
      "Showrooms, malls, hospital roofs and public buildings. Structures with flexible grids and efficient systems, delivered on programme for owners and public bodies.",
    design: [
      "Showrooms and retail buildings",
      "Roofs over existing buildings",
      "Hospital and institutional structures",
      "Sports and pool roofs",
    ],
    concerns: [
      {
        title: "Programme",
        body: "Drawings issued in a sequence that matches construction, so site work is not held up.",
      },
      {
        title: "Working over occupied buildings",
        body: "New roofs and extensions designed to be erected above buildings that stay in use.",
      },
      {
        title: "Reliability",
        body: "Calculations and drawings are cross-checked before they are issued.",
      },
    ],
    services: ["structural-design", "steel-structures", "composite-structures", "proof-checking"],
    cta: "Discuss your commercial project",
    published: true,
  },
  {
    slug: "rehabilitation-retrofitting",
    name: "Rehabilitation & Retrofitting",
    short: "Rehabilitation",
    headline: "Give an existing building a second life.",
    intro:
      "Assessment, strengthening, refurbishment and change of use. We look at what the existing structure can carry before anything new is designed onto it.",
    design: [
      "Conversion of old industrial buildings",
      "Roof replacement and refurbishment",
      "Extensions and additional floors",
      "Renovation of heritage homes",
    ],
    concerns: [
      {
        title: "Existing capacity",
        body: "The existing structure is assessed first, so the new work is based on what is actually there.",
      },
      {
        title: "Safety",
        body: "Strengthening is designed where the assessment shows it is needed, not by default.",
      },
      {
        title: "Keeping what works",
        body: "Sound walls and frames are retained where possible, saving cost and character.",
      },
    ],
    services: ["proof-checking", "steel-structures", "concrete-structures", "fabrication-drawings"],
    cta: "Request a structural assessment",
    published: true,
  },
  {
    slug: "warehousing-logistics",
    name: "Warehousing & Logistics",
    short: "Warehousing",
    headline: "Clear spans, built fast.",
    intro:
      "Warehouses and storage sheds with wide clear spans and efficient steel systems that can be fabricated and erected quickly.",
    design: ["Steel portal frame warehouses", "Multi-bay storage sheds", "Mezzanines and racking supports"],
    concerns: [
      {
        title: "Construction speed",
        body: "Repeatable portal frames and bolted connections shorten fabrication and erection.",
      },
      {
        title: "Efficiency",
        body: "Spans, bay spacing and section choices compared to bring down steel tonnage.",
      },
      {
        title: "Future expansion",
        body: "End frames and foundations can be designed to let the building grow later.",
      },
    ],
    services: ["steel-structures", "value-engineering", "fabrication-drawings"],
    cta: "Discuss your warehouse",
    published: true,
  },
  {
    slug: "data-centres",
    name: "Data Centres",
    short: "Data centres",
    headline: "Resilience and uptime.",
    intro: "Load criteria, vibration and services coordination for data centre structures.",
    design: ["Heavy floor loading", "Plant and equipment supports"],
    concerns: [
      { title: "Resilience", body: "Structures designed for the loads and redundancy the facility needs." },
      { title: "Vibration", body: "Floors and supports checked for equipment vibration." },
      { title: "Coordination", body: "Structure planned around dense services." },
    ],
    services: ["structural-design", "machine-foundations"],
    cta: "Discuss your requirements",
    published: false,
  },
];

export const sectors = all.filter((s) => s.published);

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
