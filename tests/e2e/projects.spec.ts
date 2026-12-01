import { expect, test } from "./fixtures";

test("sector filter narrows the project list", async ({ page }) => {
  await page.goto("/projects");
  const grid = page.getByRole("list", { name: "Projects" });
  const all = page.getByRole("button", { name: /^All projects/ });
  await expect(all).toHaveAttribute("aria-pressed", "true");
  const total = Number((await all.textContent())!.replace(/\D/g, ""));
  await expect(grid.getByRole("listitem")).toHaveCount(total);

  const industrial = page.getByRole("button", { name: /^Industrial/ });
  const count = Number((await industrial.textContent())!.replace(/\D/g, ""));
  await industrial.click();
  await expect(industrial).toHaveAttribute("aria-pressed", "true");
  await expect(all).toHaveAttribute("aria-pressed", "false");
  await expect(grid.getByRole("listitem")).toHaveCount(count);
  expect(count).toBeLessThan(total);
  await expect(grid.getByRole("link", { name: /Dry Mix Mortar Plant/ })).toBeVisible();
  await expect(grid.getByRole("link", { name: /Wadi House/ })).toHaveCount(0);

  await all.click();
  await expect(grid.getByRole("listitem")).toHaveCount(total);
});

test("project card opens its detail page", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("list", { name: "Projects" }).getByRole("link", { name: /Latambarcem Breweries/ }).click();
  await expect(page).toHaveURL(/\/projects\/latambarcem-brewery-bicholim$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Latambarcem Breweries");
  await expect(page.getByText("18 m steel portal frame")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Projects" })).toBeVisible();
});

test("photo lightbox opens, steps through photos and closes", async ({ page }) => {
  await page.goto("/projects/kia-motors-showroom-verna");
  const thumbs = page.getByRole("button", { name: /^Open image:/ });
  const n = await thumbs.count();
  expect(n).toBeGreaterThan(1);

  await thumbs.first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(`1 / ${n}`)).toBeVisible();

  await dialog.getByRole("button", { name: /Next/ }).click();
  await expect(dialog.getByText(`2 / ${n}`)).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByText(`1 / ${n}`)).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByText(`${n} / ${n}`)).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
