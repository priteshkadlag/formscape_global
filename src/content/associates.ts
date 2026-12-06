// Business associates page (/associates): SACPL, where Nayan Jivan Fatania is a
// director (client feedback, Dec 2026).
//
// EVERYTHING IN [SQUARE BRACKETS] IS A PLACEHOLDER awaiting content from Nayan.
// While `published` is false the page is reachable only by its URL, is marked
// noindex, and is left out of the footer and the sitemap. Replace every
// placeholder, add the images, then set `published: true`.
//
// Images go in /public/images/associates/ (flagship.jpg for the large photo).

export const associates = {
  published: false,

  name: "SACPL",
  fullName: "[SACPL full company name]",
  intro:
    "Nayan Jivan Fatania, founder of Formscape Global, is also a director of [SACPL full company name]. [One or two sentences on what SACPL does and since when.]",
  website: null as string | null, // e.g. "https://..."

  flagship: {
    name: "[Flagship project name]",
    location: "[City, State]",
    image: null as string | null, // e.g. "/images/associates/flagship.jpg"
    imageAlt: "[Describe the photo]",
    summary:
      "[Two or three sentences on the project: what it is, its scale, and SACPL's role.]",
    facts: [
      { label: "Client", value: "[Client]" },
      { label: "Scale", value: "[e.g. built-up area, span, height, tonnage]" },
      { label: "SACPL's role", value: "[e.g. design and build, execution, fabrication]" },
      { label: "Status", value: "[Completed in YYYY / Ongoing]" },
    ],
  },

  strengths: [
    { title: "[Strength 1]", body: "[One or two sentences.]" },
    { title: "[Strength 2]", body: "[One or two sentences.]" },
    { title: "[Strength 3]", body: "[One or two sentences.]" },
  ],

  // How the two companies differ, so visitors know which one to approach.
  comparison: {
    formscape: [
      "Structural design consultancy",
      "Design and cost optimisation of the architect's plans",
      "RCC, steel, long-span and composite structures",
      "Proof checking, value engineering and drawings",
    ],
    associate: ["[What SACPL does, point 1]", "[Point 2]", "[Point 3]", "[Point 4]"],
  },

  otherProjects: [
    { name: "[Project name]", location: "[City]" },
    { name: "[Project name]", location: "[City]" },
    { name: "[Project name]", location: "[City]" },
    { name: "[Project name]", location: "[City]" },
    { name: "[Project name]", location: "[City]" },
    { name: "[Project name]", location: "[City]" },
  ],
};
