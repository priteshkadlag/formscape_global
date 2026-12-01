// Company facts and supporting content, from formscapeglobal.com.
// The former practice name is no longer used anywhere (client request, Dec 2026).
// The old site gives three different founding years (2018, 2021, 2024) and two
// company names (Formscape Global / Formscape Engineers LLP). No year is shown
// here until the client confirms it.

export const story = [
  "Formscape Global is a structural engineering practice in Alto Porvorim, Goa. We are structural engineers who go beyond traditional structural engineering: we work closely with architects and builders to turn a vision into a structure that is safe, efficient and buildable.",
  "The practice started on a small scale and grew steadily by serving clients in Goa, Maharashtra and Gujarat with quality output and client satisfaction. Today Formscape Global works for developers, architects, industry and hospitality clients across the country.",
];

export const directors = [
  {
    name: "Nayan Jivan Fatania",
    photo: "/images/team/nayan-jivan-fatania.jpg",
    role: "Founder & CEO",
    bio: "A civil engineer who graduated from Goa College of Engineering, Farmagudi. Nayan has been involved in a wide range of construction and infrastructure projects, and leads Formscape Global as its founder.",
  },
  {
    name: "Lahira Salkar Fatania",
    photo: "/images/team/lahira-salkar-fatania.jpg",
    role: "Chief Operating Officer",
    bio: "Holds a Master's in Structural Engineering from Goa College of Engineering, Farmagudi. Lahira specialises in the research and design of complex structures, and works closely with clients, architects and contractors to reach each project's goals.",
  },
];

export const whyChoose = [
  {
    title: "Highly skilled team",
    body: "Our structural engineers are experienced in solving complex structural problems and offering creative solutions that meet the project's needs.",
  },
  {
    title: "Accurate mapping",
    body: "A thorough approach to structural mapping supports problem-solving, design optimisation and accurate results.",
  },
  {
    title: "Clients across India",
    body: "Working for clients in different sectors and states has taught us to adapt our approach to each project while keeping quality consistent.",
  },
  {
    title: "Reliable support",
    body: "From the first consultation to post-construction support, we give prompt responses, proactive issue resolution and attentive service.",
  },
];

export const values = ["Best quality", "Effective planning", "Dedication", "Reliable support"];

export const pillars = [
  {
    title: "Explore",
    body: "Discover possibilities, innovations and solutions in structural engineering.",
  },
  {
    title: "Transform",
    body: "Turn visions into reality and reshape the built environment.",
  },
  {
    title: "Elevate",
    body: "Raise the quality, efficiency and sustainability of structural design.",
  },
];

// Live on the current site. Brief task 12 asks for approved quotes with full
// attribution; replace these once the client supplies them.
export const testimonials = [
  {
    quote:
      "Formscape Global offers unrivalled structural engineering skills and a track record of outstanding outcomes. Their team is the best at providing what you seek and delivering excellence.",
    name: "Jignesh Patel",
  },
  {
    quote:
      "I strongly recommend Formscape Global if you need dependable, excellent structural engineering and flawless work. We have worked together and I am highly impressed with their way of working.",
    name: "Victor Dsouza",
  },
  {
    quote:
      "Formscape Global is unmatched in their knowledge and attention to detail. We have worked together on a number of projects, and each time their solutions have been excellent.",
    name: "Vinay Sharma",
  },
];

// Client list supplied by the client ("Formscape Client" sheet, 22 Nov 2026).
// Individuals are left out. `logo: null` renders the name as text (no usable
// logo yet). `light: true` marks white logos, which are darkened on the page.
export type ClientGroup = "Developers & builders" | "Industry" | "Hospitality" | "Architects";

export type Client = { name: string; group: ClientGroup; logo: string | null; light?: boolean };

const L = "/images/logos/clients/";

export const clients: Client[] = [
  { name: "Isprava", group: "Developers & builders", logo: `${L}isprava.png` },
  { name: "Vianaar", group: "Developers & builders", logo: null },
  { name: "MVR Seaview Homes", group: "Developers & builders", logo: `${L}mvr-seaview-homes.png` },
  { name: "M. Venkata Rao Infra Projects", group: "Developers & builders", logo: `${L}mvr-infra.png` },
  { name: "Mohidin Properties & Holdings", group: "Developers & builders", logo: `${L}mohidin.png` },
  { name: "Rajdeep Builders", group: "Developers & builders", logo: "/images/logos/rajdeep-builders.png" },
  { name: "Hindustan Developers", group: "Developers & builders", logo: `${L}hindustan-developers.png` },
  { name: "Jai Bhuvan Group", group: "Developers & builders", logo: `${L}jai-bhuvan.png` },
  { name: "Edcon Developers", group: "Developers & builders", logo: `${L}edcon.png` },
  { name: "Anand Bose Constructions", group: "Developers & builders", logo: `${L}anand-bose.png` },
  { name: "Equiknox", group: "Developers & builders", logo: `${L}equiknox.png`, light: true },
  { name: "Beera Homes", group: "Developers & builders", logo: `${L}beera-homes.png` },
  { name: "Ashmaki Homes", group: "Developers & builders", logo: `${L}ashmaki-homes.png`, light: true },
  { name: "Zedpoint Homes", group: "Developers & builders", logo: null },
  { name: "Goa Housing Board", group: "Developers & builders", logo: `${L}goa-housing-board.png` },
  { name: "JMJ Group", group: "Developers & builders", logo: null },
  { name: "Pai Kane Group", group: "Industry", logo: `${L}pai-kane.png` },
  { name: "Siemens", group: "Industry", logo: "/images/logos/siemens.png" },
  { name: "Molbio Diagnostics", group: "Industry", logo: `${L}molbio.png`, light: true },
  { name: "Goa Glass Fibre (3B Fibreglass)", group: "Industry", logo: "/images/logos/3b-fibreglass.png" },
  { name: "Yanni Infra Projects", group: "Industry", logo: `${L}yanni-infra.png` },
  { name: "Latambarcem Breweries", group: "Industry", logo: `${L}latambarcem.png` },
  { name: "Caculo Group", group: "Industry", logo: `${L}caculo-mall.png` },
  { name: "Darashaw", group: "Industry", logo: "/images/logos/darashaw.png" },
  { name: "Planet Hollywood Goa", group: "Hospitality", logo: "/images/logos/planet-hollywood.png" },
  { name: "Kings Mansion Resort", group: "Hospitality", logo: null },
  { name: "Hede Business Group", group: "Hospitality", logo: `${L}hede-business-group.png` },
  { name: "Thalassa", group: "Hospitality", logo: `${L}thalassa.png` },
  { name: "Roheet Hede & Associates", group: "Architects", logo: `${L}roheet-hede.png` },
  { name: "Rita Mody Joshi & Associates", group: "Architects", logo: `${L}rita-mody-joshi.png` },
  { name: "DJF Architects", group: "Architects", logo: `${L}djf-architects.svg` },
  { name: "Axiom Design", group: "Architects", logo: "/images/logos/axiom-design.png" },
  { name: "Studio Depth", group: "Architects", logo: "/images/logos/studio-depth.png" },
  { name: "Intarch Architects", group: "Architects", logo: null },
  { name: "Sketch All Studio", group: "Architects", logo: null },
  { name: "MBM Associates", group: "Architects", logo: `${L}mbm-associates.png` },
  { name: "R+ Squares (Arch. Rushina Vaidya)", group: "Architects", logo: `${L}rushina-vaidya.svg` },
  { name: "Shashi Prabhu & Associates", group: "Architects", logo: `${L}shashi-prabhu.png` },
  { name: "The Atelier Goa", group: "Architects", logo: null },
  { name: "Soares & Associates Architects", group: "Architects", logo: null },
  { name: "Architect Rushikesh H", group: "Architects", logo: `${L}architect-rushikesh.png`, light: true },
  { name: "Vallari Homes", group: "Architects", logo: `${L}vallari-homes.png` },
];

export const clientGroups: ClientGroup[] = ["Developers & builders", "Industry", "Hospitality", "Architects"];

export const affiliations = [
  { name: "Association of Consulting Civil Engineers (India)", logo: "/images/logos/acce.png" },
  { name: "Institute for Steel Development and Growth (INSDAG)", logo: "/images/logos/insdag.png" },
  { name: "The Institution of Engineers (India)", logo: "/images/logos/iei.png" },
];

export const methodology = {
  intro: [
    "At Formscape Global, designing a structure brings the science of engineering together with an artistic approach.",
    "We follow a structural design methodology that produces safe, sound, efficient and robust structures that meet the relevant codes and requirements.",
  ],
  steps: [
    {
      title: "Concept",
      body: "The structural system is developed with the architect until it fits the design, comparing materials and systems along the way.",
    },
    {
      title: "Analysis & design",
      body: "Once the system is final, the framework is analysed and designed using current structural analysis software.",
    },
    {
      title: "Cross-check",
      body: "Analysis and design results are checked thoroughly before anything is converted into drawings.",
    },
    {
      title: "Drawings",
      body: "Our detailing unit prepares construction drawings to the client's standards or our own, following Indian detailing standards for every joint.",
    },
    {
      title: "Site support",
      body: "We stay with the project through construction, answering queries and supervising where required.",
    },
  ],
};

export const drawings = [
  { src: "/images/drawings/rcc-1.jpg", title: "RCC detail, sheet 1" },
  { src: "/images/drawings/rcc-2.jpg", title: "RCC detail, sheet 2" },
  { src: "/images/drawings/rcc-3.jpg", title: "RCC detail, sheet 3" },
  { src: "/images/drawings/rcc-4.jpg", title: "RCC detail, sheet 4" },
  { src: "/images/drawings/rcc-5.jpg", title: "RCC detail, sheet 5" },
  { src: "/images/drawings/rcc-6.jpg", title: "RCC detail, sheet 6" },
  { src: "/images/drawings/rcc-7.jpg", title: "RCC detail, sheet 7" },
  { src: "/images/drawings/structural-1.jpg", title: "Structural steel detail, sheet 1" },
  { src: "/images/drawings/structural-2.jpg", title: "Structural steel detail, sheet 2" },
  { src: "/images/drawings/structural-3.jpg", title: "Structural steel detail, sheet 3" },
];

export const companyProfile = "/downloads/formscape-global-company-profile.pdf";
