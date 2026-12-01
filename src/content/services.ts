// Services. Copy is based on the "Bespoke Services" and "Structural Design
// Methodology" pages of formscapeglobal.com, tightened for the web.

import type { SectorSlug } from "./sectors";

export type Service = {
  slug: string;
  title: string;
  /** One line, used on cards and the home page. */
  summary: string;
  /** Opening paragraphs on the service page. */
  body: string[];
  /** "What we design" / "Scope" list. */
  scope: { heading: string; items: string[] };
  /** Structural systems compared or adopted. */
  systems?: { heading: string; items: string[] };
  code?: string;
  image?: string;
  imageAlt?: string;
  sectors: SectorSlug[];
  /** Shown in the home page "What we do" scene (keep to 8). */
  home: boolean;
};

export const services: Service[] = [
  {
    slug: "structural-design",
    title: "Structural Design",
    summary:
      "Complete structural design, from concept development through detailed analysis to construction documentation.",
    body: [
      "We design durable, efficient structures for a wide range of building and infrastructure projects. Our engineers work closely with clients and architects to understand the objectives, constraints and specifications of each project.",
      "From concept development to detailed analysis and construction documentation, our designs are safe, practical and buildable, with a focus on sustainability and adherence to Indian design standards.",
    ],
    scope: {
      heading: "What we deliver",
      items: [
        "Structural concept and system selection",
        "Analysis and design using structural software",
        "Cross-checked calculations",
        "General arrangement and reinforcement drawings",
        "Support during construction",
      ],
    },
    image: "/images/services/structural-design.jpg",
    imageAlt: "Steel structure on site designed by Formscape Global",
    sectors: ["villas-residences", "commercial-institutional", "hospitality", "industrial-manufacturing"],
    home: true,
  },
  {
    slug: "concrete-structures",
    title: "Concrete Structures",
    summary:
      "RCC design for homes, commercial complexes, high-rise, institutional, hotel, hospital and industrial buildings.",
    body: [
      "Concrete is strong in compression and weak in tension. Our concrete designs focus on making the most of that strength, comparing structural systems to find the one that suits the building and the budget.",
    ],
    scope: {
      heading: "What we design",
      items: [
        "Residential and commercial complexes",
        "Shopping malls and multiplex theatres",
        "High-rise buildings",
        "Educational and institutional buildings",
        "Hotels and hospitals",
        "Industrial buildings and stadiums",
      ],
    },
    systems: {
      heading: "Systems we compare",
      items: [
        "Moment resisting frames",
        "Shear-walled structures",
        "Braced frames",
        "Flat slab with shear walls",
        "Irregular concrete space frames",
        "Combinations of the above",
      ],
    },
    code: "IS 456",
    sectors: ["villas-residences", "commercial-institutional", "hospitality"],
    home: false,
  },
  {
    slug: "steel-structures",
    title: "Steel Structures",
    summary: "Portal frames, trusses and roofs designed for strength, durability and economy.",
    body: [
      "Steel is strong in compression and tension but vulnerable to buckling when slender. We choose structural systems that use its strengths and guard against that weakness.",
      "Steel is our material of choice for industrial buildings, long-span roofs and structures that need to be built quickly: sheds, showrooms, malls, stadia and stack towers.",
    ],
    scope: {
      heading: "What we design",
      items: [
        "Multi-storey steel buildings",
        "Industrial buildings and sheds",
        "Stadia structures",
        "Atriums and entrance canopies",
        "Multilevel car parking",
        "Indoor swimming pools, auditoriums and theatres",
        "Exhaust stack towers",
      ],
    },
    systems: {
      heading: "Systems we adopt",
      items: [
        "Moment resisting frames",
        "Braced frames",
        "Trusses",
        "Portal frames using standard rolled sections",
        "Portal frames using built-up sections, and lattice portal frames",
      ],
    },
    code: "IS 800",
    image: "/images/services/steel-structures.jpg",
    imageAlt: "Steel lattice structure",
    sectors: ["industrial-manufacturing", "warehousing-logistics", "commercial-institutional", "hospitality"],
    home: true,
  },
  {
    slug: "composite-structures",
    title: "Composite Structures",
    summary: "Systems that combine steel and concrete to get lighter, stronger structures.",
    body: [
      "A composite structure uses more than one structural material in a single, carefully planned system. Knowing the strengths and weaknesses of each material, we distribute them so each is used where it performs best.",
      "Composite systems are mainly used for industrial buildings, stadium structures and multi-storey buildings, where a high strength-to-weight ratio pays off.",
    ],
    scope: {
      heading: "Where we use them",
      items: ["Industrial buildings", "Stadium structures", "Multi-storey buildings"],
    },
    systems: {
      heading: "Systems we adopt",
      items: [
        "Steel roof with concrete substructure",
        "Steel frame with concrete deck in multi-storey buildings",
      ],
    },
    image: "/images/services/composite-structures.jpg",
    imageAlt: "Steel and concrete composite frame",
    sectors: ["industrial-manufacturing", "commercial-institutional"],
    home: true,
  },
  {
    slug: "liquid-retaining-structures",
    title: "Liquid Retaining Structures",
    summary: "Tanks, reservoirs and pools that resist hydraulic pressure and stay watertight.",
    body: [
      "Liquid retaining structures must hold their contents without leaks or seepage. We design concrete liquid retaining structures for strength at the ultimate limit state while restricting crack widths to permissible limits at the serviceability limit state.",
      "Steel liquid retaining structures are mainly oil and water storage tanks.",
    ],
    scope: {
      heading: "Design experience",
      items: [
        "Ground-level water tanks",
        "Water treatment plants",
        "Sewage treatment plants",
        "Sewage and water pumping stations",
        "Deep basements",
        "Swimming pools",
      ],
    },
    code: "IS 3370",
    image: "/images/services/liquid-retaining-structures.jpg",
    imageAlt: "Reinforcement for a liquid retaining structure",
    sectors: ["villas-residences", "hospitality", "industrial-manufacturing"],
    home: true,
  },
  {
    slug: "machine-foundations",
    title: "Machine Foundations",
    summary: "Foundations for heavy equipment, with vibration control and soil evaluation.",
    body: [
      "A machine's operation, performance and safety depend on a foundation that controls vibration and deflection and protects nearby structures.",
      "Our structural engineers work with geotechnical input to analyse the dynamic behaviour of the machine, evaluate soil conditions, and design foundations that meet the required performance.",
    ],
    scope: {
      heading: "What we design",
      items: [
        "Block-type foundations",
        "Foundations for reciprocating machinery",
        "Foundations for impact hammers",
        "Framed foundations for high-speed machinery",
        "Foundations for rotary machines, fans, blowers and looms",
        "Machines installed on building floors",
        "Vibration isolation",
      ],
    },
    code: "IS 2974",
    image: "/images/services/machine-foundations.jpg",
    imageAlt: "Piling rig preparing foundations",
    sectors: ["industrial-manufacturing"],
    home: true,
  },
  {
    slug: "value-engineering",
    title: "Value Engineering",
    summary: "Function, cost and performance rebalanced to cut cost without losing value.",
    body: [
      "Value is the ratio of function to cost. For structures, the required function is set by design standards, so value engineering aims for the same performance at a lower cost.",
      "Structural work is roughly 35% of the cost of a building project and close to 80% of an infrastructure project. Optimising the structure therefore has a large effect on total project cost, which is why value engineering is part of every design we do: a safe structure that is also economical.",
    ],
    scope: {
      heading: "How we achieve it",
      items: [
        "Alternative structural materials for better strength utilisation",
        "Innovative structural solutions",
        "Comparison of different possible structural systems",
      ],
    },
    sectors: ["industrial-manufacturing", "warehousing-logistics", "villas-residences", "commercial-institutional"],
    home: true,
  },
  {
    slug: "proof-checking",
    title: "Proof Checking",
    summary: "Independent review of calculations, drawings and documents before anything is built.",
    body: [
      "For projects designed by the contractor, or projects of critical importance, structural design should be scrutinised by an independent proof consultant.",
      "We check calculations, specifications and drawings for errors, inconsistencies and omissions, so the final design is accurate, compliant and fit for purpose.",
    ],
    scope: {
      heading: "What we check",
      items: [
        "Tender documents and technical specifications",
        "Compliance with tender documents and specifications",
        "Compliance with Indian design standards",
        "Consistency between design calculations and drawings",
        "Detailing and drawing clarity, for ease of execution on site",
        "Site supervision, if required",
      ],
    },
    sectors: ["commercial-institutional", "rehabilitation-retrofitting", "hospitality"],
    home: true,
  },
  {
    slug: "fabrication-drawings",
    title: "Fabrication & Technical Drawings",
    summary: "Shop-ready drawings for structural steel, pipework, sheet metal and custom fabrication.",
    body: [
      "Our drafters and engineers produce accurate, complete fabrication drawings that give fabricators, welders and erectors clear instructions, reducing errors, rework and cost.",
      "Our detailing unit also prepares civil, structural and infrastructure drawings, following either the client's own drawing standards and templates or our standards for each type of structure.",
    ],
    scope: {
      heading: "What we draw",
      items: [
        "Structural steel fabrication drawings",
        "Pipeline systems",
        "Sheet metal components",
        "Custom fabrications",
        "Civil, structural and infrastructure drawings",
      ],
    },
    image: "/images/services/fabrication-drawing.jpg",
    imageAlt: "Steel members fabricated from Formscape drawings",
    sectors: ["industrial-manufacturing", "warehousing-logistics", "rehabilitation-retrofitting"],
    home: true,
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
