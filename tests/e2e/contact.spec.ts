import { expect, test } from "./fixtures";

test("enquiry form opens WhatsApp with the message filled in", async ({ page }) => {
  // Capture window.open instead of leaving the site; WhatsApp itself is not contacted.
  await page.addInitScript(() => {
    (window as unknown as { __opened: string[] }).__opened = [];
    window.open = ((url?: string | URL) => {
      (window as unknown as { __opened: string[] }).__opened.push(String(url));
      return null;
    }) as typeof window.open;
  });
  await page.goto("/contact");

  await page.getByLabel("Name").fill("Test Architect");
  await page.getByLabel("Phone").fill("+91 90000 00000");
  await page.getByLabel(/Email/).fill("test@example.com");
  await page.getByLabel("About the project").fill("G+2 villa in Assagao, design stage");
  await page.getByRole("button", { name: "Send enquiry on WhatsApp" }).click();

  const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
  expect(opened).toHaveLength(1);
  const url = new URL(opened[0]);
  expect(url.origin + url.pathname).toBe("https://wa.me/919921999974");
  const text = url.searchParams.get("text")!;
  expect(text).toContain("I'm Test Architect");
  expect(text).toContain("G+2 villa in Assagao, design stage");
  expect(text).toContain("Phone: +91 90000 00000");
  expect(text).toContain("Email: test@example.com");
});

test("form will not submit without the required fields", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send enquiry on WhatsApp" }).click();
  await expect(page.getByLabel("Name")).toHaveJSProperty("validity.valueMissing", true);
});

test("floating CTA shows everywhere except the contact page", async ({ page }) => {
  const floating = page.getByTestId("floating-cta");
  const whatsapp = floating.getByRole("link", { name: "Chat with Formscape Global on WhatsApp" });

  await page.goto("/about");
  await expect(floating.getByRole("link", { name: "Discuss your project" })).toBeVisible();
  await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/919921999974\?text=/);

  await floating.getByRole("link", { name: "Discuss your project" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(floating.getByRole("link", { name: "Discuss your project" })).toHaveCount(0);
  await expect(whatsapp).toBeVisible();
});
