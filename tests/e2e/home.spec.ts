import { expect, test } from "./fixtures";

// Client feedback, Dec 2026: a visitor must understand the business without
// scrolling, on any common screen.
const screens = [
  { name: "small phone", width: 360, height: 640 },
  { name: "phone", width: 390, height: 664 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1366, height: 650 },
  { name: "desktop", width: 1920, height: 950 },
];

for (const { name, width, height } of screens) {
  test(`home explains the business without scrolling on a ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const hero = page.locator("#top");
    for (const item of [
      hero.getByRole("heading", { level: 1 }),
      hero.getByText(/designs the structure of villas/),
      hero.getByRole("link", { name: "Value engineering" }),
      hero.getByRole("link", { name: "Discuss your project" }),
      hero.getByText("75+"),
      hero.getByText("Projects completed"),
    ]) {
      await expect(item).toBeInViewport({ ratio: 1 });
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("FAQ link in the footer opens the questions", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "FAQ" }).click();
  await expect(page).toHaveURL(/\/services#faq$/);
  await page.getByText("How many projects has Formscape Global completed?").click();
  await expect(page.getByText(/More than 75, covering about 2 million square feet/)).toBeVisible();
});

test.describe("opening animation", () => {
  test.use({ reducedMotion: "no-preference" });

  test("plays once, clears quickly and does not replay", async ({ page }) => {
    // Record whether the overlay was ever shown, from the very first paint.
    await page.addInitScript(() => {
      const w = window as unknown as { introPlayed: boolean };
      w.introPlayed = false;
      new MutationObserver(() => {
        if (document.querySelector("#preloader[data-play]")) w.introPlayed = true;
      }).observe(document, { subtree: true, childList: true, attributes: true });
    });
    const played = () => page.evaluate(() => (window as unknown as { introPlayed: boolean }).introPlayed);
    const overlay = page.locator("#preloader");

    await page.goto("/");
    await expect(overlay).toBeHidden({ timeout: 3000 });
    expect(await played()).toBe(true);

    // Leaving and coming back inside the site.
    await page.evaluate(() => ((window as unknown as { introPlayed: boolean }).introPlayed = false));
    await page.getByRole("contentinfo").getByRole("link", { name: "FAQ" }).click();
    await expect(page).toHaveURL(/\/services/);
    await page.goBack();
    await expect(page.locator("#top")).toBeVisible();
    await expect(overlay).toBeHidden();
    expect(await played()).toBe(false);

    await page.reload();
    await expect(overlay).toBeHidden();
    expect(await played()).toBe(false);
  });
});

test("opening animation is skipped with reduced motion", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#preloader")).toBeHidden();
  expect(await page.evaluate(() => sessionStorage.getItem("fs-intro"))).toBeNull();
});

test.describe("opening animation without styles", () => {
  test.use({ reducedMotion: "no-preference" });

  test("never covers the page when the stylesheet is missing", async ({ page }) => {
    await page.route(/\.css(\?|$)/, (route) => route.abort());
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#preloader")).toBeHidden();
  });
});

test("services page answers the founders' questions", async ({ page }) => {
  await page.goto("/services");
  const faq = page.locator("#faq");
  await expect(faq.getByRole("heading", { name: "From the founders" })).toBeVisible();
  await faq.getByText("Does Formscape’s responsibility end with the submission of structural drawings?").click();
  await expect(faq.getByText(/our engineers undertake agreed site inspections/)).toBeVisible();
});

test("brochure downloads from the home page", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.getByRole("link", { name: "Download brochure" }).getAttribute("href");
  const res = await request.get(href!);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("pdf");
});
