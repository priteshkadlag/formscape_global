import { expect, test } from "./fixtures";

const pages = [
  { path: "/", heading: /Structuring/ },
  { path: "/about", heading: "We bring life to your designs." },
  { path: "/services", heading: "From concept to construction documents." },
  { path: "/services/steel-structures", heading: "Steel Structures" },
  { path: "/sectors", heading: "Engineering for the way you build." },
  { path: "/sectors/industrial-manufacturing", heading: "Plants and sheds designed around the process." },
  { path: "/projects", heading: "Structures we have engineered." },
  { path: "/projects/kia-motors-showroom-verna", heading: "KIA Motors Showroom" },
  { path: "/methodology", heading: "Structural design methodology." },
  { path: "/sample-drawings", heading: "Sample drawings." },
  { path: "/independent-review", heading: "Already have a structural consultant?" },
  { path: "/careers", heading: "Build your career in structural engineering." },
  { path: "/contact", heading: "Discuss your project." },
  { path: "/privacy", heading: "Privacy notice." },
];

for (const { path, heading } of pages) {
  test(`${path} loads with a single h1`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  });
}

test("header navigation reaches each section", async ({ page }) => {
  await page.goto("/about");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [label, url, heading] of [
    ["Services", /\/services$/, "From concept to construction documents."],
    ["Sectors", /\/sectors$/, "Engineering for the way you build."],
    ["Projects", /\/projects$/, "Structures we have engineered."],
    ["Contact", /\/contact$/, "Discuss your project."],
  ] as const) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(url);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
});

test("old WordPress URLs redirect to the new pages", async ({ request }) => {
  const redirects: [string, string][] = [
    ["/about-us", "/about"],
    ["/our-projects", "/projects"],
    ["/contact-us", "/contact"],
    ["/bespoke-services", "/services"],
    ["/structural-design-methodology", "/methodology"],
    ["/sample-drawing", "/sample-drawings"],
    ["/completed-projects", "/projects"],
  ];
  for (const [from, to] of redirects) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers()["location"], from).toBe(to);
  }
});

test("unknown pages show the not-found page", async ({ page }) => {
  await page.goto("/this-page-does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't stand here.");
  // Unknown project slugs render the same page (status 200 is a known
  // limitation of Cache Components; the page is marked noindex).
  await page.goto("/projects/not-a-real-project");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't stand here.");
  // Next may emit the tag more than once on a streamed not-found page.
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
});

test("sitemap and robots are published", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://formscapeglobal.com/projects/kia-motors-showroom-verna");
  expect(sitemap).toContain("https://formscapeglobal.com/services/proof-checking");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://formscapeglobal.com/sitemap.xml");
});
