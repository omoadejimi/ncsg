import { expect, test } from "@playwright/test";

const about = "/docs/foundations/about-this-guide";

test.beforeEach(async ({ page }) => {
  await page.route(/google-analytics\.com|googletagmanager\.com/, route => route.abort());
});

test.describe("server-rendered guide discovery", () => {
  test.use({ javaScriptEnabled: false });

  test("homepage explains fit and links to scope and citation guidance without JavaScript", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "When to use NCSG", exact: true })).toBeVisible();
    await page.getByRole("link", { name: "About the guide, how to use it and how to cite it", exact: true }).click();
    await expect(page).toHaveURL(about);
    await expect(page.getByRole("heading", { level: 1, name: "About this guide" })).toBeVisible();
    await expect(page.locator("#adopt-the-guide-in-your-team")).toBeVisible();
    await expect(page.locator("#understand-evidence-and-review-status")).toBeVisible();
    await expect(page.getByRole("main")).toContainText("does not claim government endorsement");
    await expect(page.getByRole("main")).toContainText("30 December 2026");
    await expect(page.getByRole("navigation", { name: "Footer", exact: true }).getByRole("link", { name: "About this guide" })).toHaveAttribute("href", about);
  });

  test("a topic citation provides a canonical link and an exact-version workflow", async ({ page }) => {
    await page.goto("/docs/nigeria/nigerian-english");
    await page.getByText("Cite this page", { exact: true }).click();
    const citation = page.locator("details");
    await expect(citation.getByRole("link", { name: "https://ncsg.guide/docs/nigeria/nigerian-english", exact: true })).toHaveAttribute("href", "https://ncsg.guide/docs/nigeria/nigerian-english");
    await expect(citation.getByRole("link", { name: "View page history" })).toHaveAttribute("href", "https://github.com/omoadejimi/ncsg/commits/main/content/docs/nigeria/nigerian-english.mdx");
    await citation.getByRole("link", { name: "citation and reuse guidance" }).click();
    await expect(page.locator("#cite-a-page-and-identify-its-version")).toBeInViewport();
    await expect(page.getByRole("main")).toContainText("a link containing main can change");
  });
});

test("scope guidance is searchable and fits a narrow viewport", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Search the guide/ }).click();
  await page.getByRole("combobox").fill("citation");
  await page.getByRole("option", { name: /^About this guide/ }).click();
  await expect(page).toHaveURL(about);
  await expect(page.getByRole("main")).toBeFocused();
  await page.setViewportSize({ width: 320, height: 700 });
  await page.getByText("Cite this page", { exact: true }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
