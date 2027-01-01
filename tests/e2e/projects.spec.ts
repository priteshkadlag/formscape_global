import { readdirSync } from "node:fs";
import { join } from "node:path";
import { projectPhotos, projects } from "../../src/content/projects";
import { expect, test } from "./fixtures";

test("category filter narrows the project list", async ({ page }) => {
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

test("every category on the home page opens its projects", async ({ page }) => {
  await page.goto("/");
  const list = page.getByRole("list", { name: "Project categories" });
  await expect(list.getByRole("listitem")).toHaveCount(7);
  await list.getByRole("link", { name: "Hospitality" }).click();
  await expect(page).toHaveURL(/\/projects#hospitality$/);
  await expect(page.getByRole("button", { name: /^Hospitality/ })).toHaveAttribute("aria-pressed", "true");
  const grid = page.getByRole("list", { name: "Projects", exact: true });
  await expect(grid.getByRole("link", { name: /King's Mansion Resort/ })).toBeVisible();
  await expect(grid.getByRole("link", { name: /Wadi House/ })).toHaveCount(0);
});

test("project card opens its detail page", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("list", { name: "Projects" }).getByRole("link", { name: /Latambarcem Brewers/ }).click();
  await expect(page).toHaveURL(/\/projects\/latambarcem-brewery-bicholim$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Latambarcem Brewers");
  await expect(page.getByText("Span: 18 m steel portal frame.")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Projects" })).toBeVisible();
});

test("a project with a case study shows it", async ({ page }) => {
  await page.goto("/projects/isprava-mandrem");
  const study = page.getByRole("region", { name: "Engineering Excellence on Challenging Terrain" });
  for (const title of ["Engineering challenges", "Engineering solutions", "Value delivered", "Expertise applied"]) {
    await expect(study.getByRole("heading", { name: title })).toBeVisible();
  }
  await page.goto("/projects/isprava-alvora");
  await expect(page.locator("#case-study")).toHaveCount(0);
});

test("case studies filter lists only projects with a case study", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: /^Case studies/ }).click();
  const grid = page.getByRole("list", { name: "Projects" });
  await expect(grid.getByRole("listitem")).toHaveCount(projects.filter((p) => p.caseStudy).length);
  await expect(grid.getByRole("link", { name: /Warehouse, Insuli/ })).toBeVisible();
});

test("every project has its photos on disk", async () => {
  for (const p of projects) {
    const files = readdirSync(join("public/images/projects", p.slug)).sort();
    const expected = projectPhotos(p).map((photo) => photo.src.split("/").pop());
    expect(files, p.slug).toEqual(expected);
  }
});

test("photo lightbox opens, steps through photos and closes", async ({ page }) => {
  await page.goto("/projects/isprava-alvora");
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
