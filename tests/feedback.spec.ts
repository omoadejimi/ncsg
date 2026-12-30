import { expect, test } from "@playwright/test";

const feedback = "/docs/operations/feedback";

test.beforeEach(async ({ page }) => {
  await page.route(/google-analytics\.com|googletagmanager\.com/, route => route.abort());
});

test.describe("feedback without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("visitors can find the process and choose an appropriate public form", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Footer", exact: true }).getByRole("link", { name: "Give feedback", exact: true }).click();
    await expect(page).toHaveURL(feedback);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1, name: "Give feedback", exact: true })).toBeVisible();
    await expect(main).toContainText("your submission and account name will be visible");
    await expect(main).toContainText("An anonymous or confidential feedback route is not available yet");
    const forms = [
      ["Report a problem or ask a question on GitHub", "01-feedback.yml"],
      ["Propose a guidance change on GitHub", "02-proposal.yml"],
      ["Share research or an adoption experience on GitHub", "03-evidence.yml"],
    ];
    for (const [name, template] of forms) {
      await expect(main.getByRole("link", { name, exact: true })).toHaveAttribute("href", `https://github.com/omoadejimi/ncsg/issues/new?template=${template}`);
    }
    await expect(main).toContainText("five working days");
    await expect(main).toContainText("at least 14 days");
    await page.setViewportSize({ width: 320, height: 700 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test("a page feedback link preserves its exact canonical context for the form", async ({ page }) => {
    const pathname = "/docs/nigeria/nigerian-english";
    await page.goto(pathname);
    const region = page.getByRole("region", { name: "Help improve this page", exact: true });
    await expect(region).toContainText("Feedback and your account name are public on GitHub");
    const href = await region.getByRole("link", { name: "Give feedback on this page", exact: true }).getAttribute("href");
    const url = new URL(href!);
    expect(url.origin).toBe("https://github.com");
    expect(url.pathname).toBe("/omoadejimi/ncsg/issues/new");
    expect(url.searchParams.get("template")).toBe("01-feedback.yml");
    expect(url.searchParams.get("page")).toBe(`https://ncsg.guide${pathname}`);
    await region.getByRole("link", { name: "How feedback is handled", exact: true }).click();
    await expect(page).toHaveURL(feedback);
  });
});

test("feedback guidance can be reached through the guide search", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Search the guide/ }).click();
  await page.getByRole("combobox").fill("feedback");
  await page.getByRole("option", { name: /^Give feedback/ }).click();
  await expect(page).toHaveURL(feedback);
  await expect(page.getByRole("main")).toBeFocused();
});
