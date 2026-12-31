// Main project categories, in the client's own order and wording ("Formscape"
// sheet, 31 Dec 2026). Used by the project filter, project cards, service pages
// and the category list on the home page. A category without a published project
// is still listed on the home page, but gets no filter button.

export type SectorSlug =
  | "residential"
  | "commercial"
  | "hospitality"
  | "industrial"
  | "institutional"
  | "infrastructure"
  | "government-public";

export type Sector = {
  slug: SectorSlug;
  name: string;
  /** Short label for filters and chips. */
  short: string;
  /** What the category covers. */
  covers: string;
};

export const sectors: Sector[] = [
  {
    slug: "residential",
    name: "Residential",
    short: "Residential",
    covers: "Luxury villas, private residences, apartments, gated communities and high-rise residential buildings",
  },
  {
    slug: "commercial",
    name: "Commercial",
    short: "Commercial",
    covers: "Office buildings, retail spaces, shopping complexes and automobile showrooms",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    short: "Hospitality",
    covers: "Hotels, resorts, boutique hotels, restaurants and banquet halls",
  },
  {
    slug: "industrial",
    name: "Industrial",
    short: "Industrial",
    covers: "Factories, manufacturing facilities, breweries and industrial plants",
  },
  {
    slug: "institutional",
    name: "Institutional",
    short: "Institutional",
    covers: "Schools, colleges, universities, hospitals and research facilities",
  },
  {
    slug: "infrastructure",
    name: "Infrastructure",
    short: "Infrastructure",
    covers: "Jetties, shipyards, public infrastructure and utility structures",
  },
  {
    slug: "government-public",
    name: "Government & Public Buildings",
    short: "Government & public",
    covers: "Government offices, public housing and administrative buildings",
  },
];
