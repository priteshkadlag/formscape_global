// All home page copy lives here so it can be edited without touching components.

export const site = {
  name: "Formscape Global",
  tagline: "Rethinking Structural Engineering",
  phone: "+91 99219 99974",
  phoneHref: "tel:+919921999974",
  whatsapp: "919921999974",
  email: "nayan@formscapeglobal.com",
  address: [
    "Office No. 113/114, First Floor, Building No. S3",
    "Nova Cidade Complex, Alto – Porvorim",
    "Goa 403521",
  ],
  landmark: "Near Mall De Goa",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Nova+Cidade+Complex+Alto+Porvorim+Goa+403521",
  social: [
    { label: "LinkedIn", href: "https://in.linkedin.com/in/nayan-fatania-b45277102" },
    { label: "Instagram", href: "https://www.instagram.com/nayanfatania_associates/" },
    { label: "Facebook", href: "https://www.facebook.com/formscapeglobal" },
  ],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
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

export const services = [
  {
    title: "Structural Design",
    body: "Complete design from concept development through detailed analysis to construction documentation.",
  },
  {
    title: "Fabrication Drawing",
    body: "Shop-ready drawings for structural steel, pipework, sheet metal and custom fabrication.",
  },
  {
    title: "Proof Checking",
    body: "Independent review of calculations, drawings and documents before anything is built.",
  },
  {
    title: "Steel Structures",
    body: "Portal frames, trusses and roofs designed for strength, durability and economy.",
  },
  {
    title: "Liquid Retaining Structures",
    body: "Tanks, reservoirs and pools that resist hydraulic pressure and stay watertight.",
  },
  {
    title: "Composite Structures",
    body: "Systems that combine materials to get lighter, stronger members.",
  },
  {
    title: "Machine Foundations",
    body: "Foundations for heavy equipment, with vibration control and soil evaluation.",
  },
  {
    title: "Value Engineering",
    body: "Function, cost and performance rebalanced to cut cost without losing value.",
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

export const projects = [
  {
    name: "Shed for Pai Kane Group",
    place: "Banda, Maharashtra",
    type: "Industrial",
    detail: "1,500 m² steel portal frame with a 20 m span and bolted connections.",
    image: "/images/banda.jpeg",
    alt: "Steel portal frame and roof sheeting of the shed at Banda",
  },
  {
    name: "Serraulim Villa",
    place: "Margao, Goa",
    type: "Residential",
    detail: "RCC framed villas. Architect: Pratik Kurtarkar.",
    image: "/images/serraulim.jpeg",
    alt: "Concrete frame of Serraulim Villa under construction",
  },
  {
    name: "Industrial Shed, Corlim IDC",
    place: "Corlim, Goa",
    type: "Industrial",
    detail: "Steel shed for an industrial estate plot.",
    image: "/images/corlim.jpeg",
    alt: "Render of the industrial shed at Corlim IDC",
  },
  {
    name: "Villa at Siolim",
    place: "Siolim, Goa",
    type: "Residential",
    detail: "Two-storey private villa.",
    image: "/images/siolim.jpeg",
    alt: "Render of the white two-storey villa at Siolim",
  },
  {
    name: "Kings Mansion",
    place: "Candolim, Goa",
    type: "Residential",
    detail: "Private mansion. Architect: Gauravi Creations.",
    image: "/images/kings.jpeg",
    alt: "Kings Mansion in Candolim during construction",
  },
];

export const numbers = [
  { value: 33, suffix: "", label: "Projects in the portfolio" },
  { value: 30, suffix: " m", label: "Exhaust stack towers at Mopa Airport and Vizag Port" },
  { value: 20, suffix: " m", label: "Clear-span steel portal frame at Banda" },
  { value: 3, suffix: "", label: "States served: Goa, Maharashtra, Gujarat" },
];

export const team = [
  {
    name: "Nayan Jivan Fatania",
    role: "Founder & CEO",
    body: "Civil engineer from Goa College of Engineering, Farmagudi. Founded the practice as Nayan Fatania & Associates, now Formscape Global.",
  },
  {
    name: "Lahira Salkar Fatania",
    role: "COO",
    body: "Master's in Structural Engineering from Goa College of Engineering. Leads research and design of complex structures.",
  },
];
