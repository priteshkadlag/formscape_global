import { expect, test } from "./fixtures";

test("mobile menu opens, navigates and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(menu).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});

for (const path of ["/", "/about", "/projects", "/projects/latambarcem-brewery-bicholim", "/services/steel-structures", "/contact"]) {
  test(`${path} has no horizontal scroll at phone width`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("project filter wraps and still works by touch", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: /^Hospitality/ }).tap();
  await expect(page.getByRole("button", { name: /^Hospitality/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("list", { name: "Projects" }).getByRole("link", { name: /King's Mansion Resort/ })).toBeVisible();
});
