import { test as base } from "@playwright/test";

// Every test blocks third-party embeds we don't own (the Google Maps iframe on
// /contact), so tests stay fast and don't depend on Google being reachable.
export const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route(/^https:\/\/(maps\.google\.com|www\.google\.com\/maps)\//, (route) => route.abort());
    await provide(page);
  },
});

export { expect } from "@playwright/test";
