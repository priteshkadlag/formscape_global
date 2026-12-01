import { expect, test } from "./fixtures";

test("footer social links open the right profiles in a new tab", async ({ page }) => {
  await page.goto("/services");
  const footer = page.getByRole("contentinfo");
  const expected: [string, RegExp][] = [
    ["LinkedIn", /linkedin\.com\/in\/nayan-fatania/],
    ["Instagram", /instagram\.com\//],
    ["Facebook", /facebook\.com\/formscapeglobal/],
    ["X", /twitter\.com\/nayn0507/],
  ];
  for (const [name, href] of expected) {
    const link = footer.getByRole("link", { name: `Formscape Global on ${name}` });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

test("footer links navigate", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("navigation", { name: "Company" }).getByRole("link", { name: "Careers" }).click();
  await expect(page).toHaveURL(/\/careers$/);
  await page.getByRole("navigation", { name: "Expertise" }).getByRole("link", { name: "Independent review" }).click();
  await expect(page).toHaveURL(/\/independent-review$/);
});

test("back to top returns to the top of the page", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Back to top" }).scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  await page.getByRole("button", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test.describe("with animations on", () => {
  test.use({ reducedMotion: "no-preference" });

  test("back to top scrolls smoothly to the top", async ({ page }) => {
    await page.goto("/services");
    const button = page.getByRole("button", { name: "Back to top" });
    // Scroll the way a visitor does: Lenis overrides programmatic window.scrollTo.
    await page.mouse.move(400, 400);
    await expect
      .poll(async () => {
        await page.mouse.wheel(0, 4000);
        return page.evaluate(() => window.scrollY);
      })
      .toBeGreaterThan(1500);
    await button.click();
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBe(0);
  });
});
