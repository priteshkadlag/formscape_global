// Company facts and supporting content, from formscapeglobal.com.
// The former practice name is no longer used anywhere (client request, Dec 2026).
// The old site gives three different founding years (2018, 2021, 2024) and two
// company names (Formscape Global / Formscape Engineers LLP). No year is shown
// here until the client confirms it.

export const story = [
  "Formscape Global is a structural engineering practice in Alto Porvorim, Goa. Our engineers work closely with architects and developers to turn a design into a structure that is safe, efficient and buildable.",
  "The practice started small and grew by working for clients in Goa, Maharashtra and Gujarat. Today it designs for developers, architects, industrial companies and hotels across the country.",
];

export const directors = [
  {
    name: "Nayan Jivan Fatania",
    photo: "/images/team/nayan-jivan-fatania.webp",
    role: "Founder & CEO",
    bio: "A civil engineer who graduated from Goa College of Engineering, Farmagudi. Nayan has worked on construction and infrastructure projects of many kinds, and leads Formscape Global as its founder.",
  },
  {
    name: "Lahira Salkar Fatania",
    photo: "/images/team/lahira-salkar-fatania.webp",
    role: "Chief Operating Officer",
    bio: "Holds a Master's in Structural Engineering from Goa College of Engineering, Farmagudi. Lahira specialises in the research and design of complex structures, and works closely with clients, architects and contractors to reach each project's goals.",
  },
];

export const whyChoose = [
  {
    title: "Highly skilled team",
    body: "Our structural engineers have years of experience with complex structural problems.",
  },
  {
    title: "Accurate mapping",
    body: "We map the structure in detail before designing it, which helps us optimise the design and get accurate results.",
  },
  {
    title: "Clients across India",
    body: "Working for clients in different sectors and states has taught us to adapt our approach to each project while keeping quality consistent.",
  },
  {
    title: "Reliable support",
    body: "From the first consultation to support after construction, we answer quickly and raise problems early.",
  },
];

// The client's five guiding principles ("The Formscape Way", 31 Dec 2026).
export const principles = [
  "Respect the architect's vision",
  "Protect the client's investment",
  "Optimise through intelligent engineering",
  "Design with construction in mind",
  "Remain accountable throughout the project",
];

export const pillars = [
  {
    title: "Explore",
    body: "We test several structural options before settling on one.",
  },
  {
    title: "Transform",
    body: "We turn the architect's design into a structure that can be built.",
  },
  {
    title: "Elevate",
    body: "We look for leaner, more efficient structures that use less material.",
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
export type ClientGroup = "Developers" | "Industry" | "Hospitality" | "Architects";

export type Client = { name: string; group: ClientGroup; logo: string | null; light?: boolean };

const L = "/images/logos/clients/";

export const clients: Client[] = [
  { name: "Isprava", group: "Developers", logo: `${L}isprava.png` },
  { name: "Vianaar", group: "Developers", logo: null },
  { name: "MVR Seaview Homes", group: "Developers", logo: `${L}mvr-seaview-homes.png` },
  { name: "M. Venkata Rao Infra Projects", group: "Developers", logo: `${L}mvr-infra.png` },
  { name: "Mohidin Properties & Holdings", group: "Developers", logo: `${L}mohidin.png` },
  { name: "Rajdeep Builders", group: "Developers", logo: "/images/logos/rajdeep-builders.png" },
  { name: "Hindustan Developers", group: "Developers", logo: `${L}hindustan-developers.png` },
  { name: "Jai Bhuvan Group", group: "Developers", logo: `${L}jai-bhuvan.png` },
  { name: "Edcon Developers", group: "Developers", logo: `${L}edcon.png` },
  { name: "Anand Bose Constructions", group: "Developers", logo: `${L}anand-bose.png` },
  { name: "Equiknox", group: "Developers", logo: `${L}equiknox.png`, light: true },
  { name: "Beera Homes", group: "Developers", logo: `${L}beera-homes.png` },
  { name: "Ashmaki Homes", group: "Developers", logo: `${L}ashmaki-homes.png`, light: true },
  { name: "Zedpoint Homes", group: "Developers", logo: null },
  { name: "Goa Housing Board", group: "Developers", logo: `${L}goa-housing-board.png` },
  { name: "JMJ Group", group: "Developers", logo: null },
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

export const clientGroups: ClientGroup[] = ["Developers", "Industry", "Hospitality", "Architects"];

export const affiliations = [
  { name: "Association of Consulting Civil Engineers (India)", logo: "/images/logos/acce.png" },
  { name: "Institute for Steel Development and Growth (INSDAG)", logo: "/images/logos/insdag.png" },
  { name: "The Institution of Engineers (India)", logo: "/images/logos/iei.png" },
];

export const methodology = {
  intro: [
    "At Formscape Global, a structure starts with the architecture and is then proved by engineering.",
    "We follow the same design method on every project, so each structure is safe, efficient and meets the relevant codes.",
  ],
  // "Our design and delivery process" from the client's FAQ document.
  steps: [
    {
      title: "Understand",
      body: "We meet architects, clients and developers to understand their vision, requirements and budget.",
    },
    {
      title: "Collaborate",
      body: "We prepare General Arrangement drawings showing columns, beams and slabs, and agree them with the architect.",
    },
    {
      title: "Engineer",
      body: "We size the members, then carry out structural analysis and detailed design. Results are cross-checked before they become drawings.",
    },
    {
      title: "Optimise",
      body: "We evaluate alternative systems, material quantities and construction costs.",
    },
    {
      title: "Deliver",
      body: "We release coordinated structural drawings ahead of construction.",
    },
    {
      title: "Monitor",
      body: "We carry out agreed site inspections using structured quality checklists.",
    },
    {
      title: "Report",
      body: "We share observations and recommendations with everyone involved in the project.",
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

// Shown on /services with FAQPage structured data, so search and AI answer
// engines can quote them.
type FaqItem = { q: string; a: string };

// Word for word from the client's "Formscape FAQs" document, 31 Dec 2026.
const founderFaqs: FaqItem[] = [
  {
    q: "How does Formscape approach a new project?",
    a: "Every project begins with a conversation. We meet with architects, clients and developers to understand their vision, requirements, expectations and budget. We believe effective structural engineering begins with listening and understanding before designing.",
  },
  {
    q: "How do you balance architectural vision with structural engineering?",
    a: "We believe we can truly add value only when our engineering solutions complement the architect’s vision. Rather than imposing a structural system on the architecture, we explore suitable engineering solutions that respect architectural intent while ensuring structural safety, functionality and cost efficiency.",
  },
  {
    q: "What is your structural design process?",
    a: "Once we receive the architectural drawings, we prepare General Arrangement (GA) drawings outlining the proposed locations of columns, beams, slabs and other structural elements. These drawings are shared with the architect for review and approval. Once the structural arrangement is agreed upon, we proceed with preliminary member sizing, followed by detailed structural analysis, design and detailing.",
  },
  {
    q: "How does Formscape help optimise construction costs?",
    a: "We evaluate alternative structural systems, design methodologies, member sizes and material quantities to arrive at efficient engineering solutions. Structural optimisation is an iterative process. Wherever opportunities arise for cost savings, we revisit the design and explore alternatives in consultation with the architect and client, without compromising structural safety or architectural intent.",
  },
  {
    q: "Why do you emphasise completing structural drawings before construction begins?",
    a: "Our approach is to complete structural design and release the required drawings before construction commences, subject to timely design inputs and approvals. This enables clients to assess structural quantities, estimate construction costs, plan procurement and make informed financial decisions before committing to execution. It also helps minimise unexpected costs and delays during construction.",
  },
  {
    q: "What happens if the estimated structural cost exceeds the client’s expectations?",
    a: "We revisit the design and evaluate alternative structural systems and construction methodologies. We believe the design process should remain flexible enough to accommodate meaningful improvements. This collaborative, back-and-forth process is undertaken in the best interest of the client.",
  },
  {
    q: "Does Formscape’s responsibility end with the submission of structural drawings?",
    a: "No. We believe that good engineering must translate into good construction. During execution, our engineers undertake agreed site inspections to review reinforcement detailing, structural workmanship and relevant concrete quality checks against approved drawings and project requirements.",
  },
  {
    q: "How does Formscape monitor structural quality during construction?",
    a: "Our engineers follow structured inspection checklists during site visits. Observations, recommendations and any identified deviations are documented and communicated to clients and relevant stakeholders. This systematic approach promotes accountability, transparency and consistency throughout construction.",
  },
  {
    q: "What is Formscape’s ultimate objective on every project?",
    a: "Our objective is to deliver a structure that respects the architect’s vision, protects the client’s investment, is safe and efficient, and is practical to construct. We want every project to benefit from our involvement — technically, economically and through the quality of our professional relationships.",
  },
];

// Practical questions people ask before hiring a structural engineer. Every
// answer uses facts stated elsewhere on the site.
const practicalFaqs: FaqItem[] = [
  {
    q: "How many projects has Formscape Global completed?",
    a: "More than 75, covering about 2 million square feet. They include villas, resorts, showrooms, factories, warehouses and stack towers.",
  },
  {
    q: "Can you reduce the structural cost of my building?",
    a: "Often, yes. We review the architect's plans before sizing any member and look for a more efficient structure. On a 4,000 m² manufacturing unit at Banda this saved about ₹80 lakh, and on a warehouse at Insuli it saved 8,000 kg of steel.",
  },
  {
    q: "How long a span can you design without columns?",
    a: "The KIA Motors showroom at Verna has a 34 m clear span with no intermediate columns, using a steel portal frame with tubular roof trusses. The right system for your building depends on the use, the loads and the depth available for the structure.",
  },
  {
    q: "Can you strengthen or extend an existing building?",
    a: "Yes. At King's Mansion in Candolim we retrofitted the existing buildings and added new concrete structures between them to create a 48-key resort. At Latambarcem Breweries we kept part of an old industrial building and retrofitted its roof.",
  },
  {
    q: "What does a structural engineer do on a building project?",
    a: "A structural engineer designs the frame that carries the building's loads: foundations, columns, beams, slabs and roof. At Formscape Global we choose the structural system with the architect, analyse and design it in software, cross-check the results, and prepare the construction drawings.",
  },
  {
    q: "Where does Formscape Global work?",
    a: "We have offices in Alto Porvorim, Goa, and in Mumbai. We have designed projects across Goa, at Banda and Insuli in Maharashtra, in Gujarat, and at Visakhapatnam Port in Andhra Pradesh, and we work for clients across India.",
  },
  {
    q: "Which design codes do you follow?",
    a: "Indian Standards: IS 456 for reinforced concrete, IS 800 for steel, IS 3370 for liquid retaining structures such as tanks and pools, and IS 2974 for machine foundations.",
  },
  {
    q: "How much of a project's cost goes into the structure?",
    a: "Roughly 35% of the cost of a building project, and close to 80% of an infrastructure project, is structural work. That is why value engineering the structure has a large effect on total project cost.",
  },
  {
    q: "Can you review a structural design done by another consultant?",
    a: "Yes. Through proof checking and independent review we check calculations, drawings and specifications against Indian Standards and the tender documents, and give you written findings. Your existing consultant stays on the project.",
  },
  {
    q: "Do you prepare fabrication drawings for steel structures?",
    a: "Yes. Our detailing unit prepares fabrication drawings for structural steel, pipework, sheet metal and custom fabrication, following your drawing standards or ours.",
  },
  {
    q: "What kinds of structures do you design?",
    a: "Private villas and villa developments, resort extensions, showrooms, mall roofs, industrial sheds and plants, breweries, swimming pools, machine foundations and 30 m exhaust stack towers.",
  },
  {
    q: "What do you need from me to start?",
    a: "The architectural drawings or a sketch, the site location, the type of structure and the stage the project is at. Send them through the enquiry form, on WhatsApp, or call +91 99219 99974.",
  },
];

export const faqGroups = [
  { title: "From the founders", items: founderFaqs },
  { title: "Practical questions", items: practicalFaqs },
];

export const faqs = faqGroups.flatMap((g) => g.items);
