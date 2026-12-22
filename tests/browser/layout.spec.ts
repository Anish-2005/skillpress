import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
const routes = [
  { label: "home", path: "/" },
  { label: "catalog", path: "/skills" },
  { label: "detail", path: "/skills/inkframe" },
];

async function verifyNoMajorViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const major = violations.filter((violation) => violation.impact === "critical" || violation.impact === "serious");
  expect(major.map(({ id, nodes }) => ({ id, elements: nodes.map((node) => node.target) }))).toEqual([]);
}

for (const width of widths) {
  test(`primary pages fit at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });

    for (const { label, path } of routes) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (process.env.SKILLPRESS_SCREENSHOTS && (width === 390 || width === 1440)) {
        await page.evaluate(() => document.fonts.ready);
        if (label === "detail" && width === 1440) {
          const player = page.locator('iframe[title="Inkframe bundled playback sample"]');
          await player.scrollIntoViewIfNeeded();
          await expect(player.contentFrame().locator("#num")).toHaveText("1 / 24");
        }
        await page.screenshot({ path: info.outputPath(`${label}-${width}.png`), animations: "disabled", fullPage: width >= 768 });
        if (label === "home" && width === 1440) {
          await page.screenshot({ path: info.outputPath("home-first-viewport.png"), animations: "disabled" });
          await page.locator("footer").screenshot({ path: info.outputPath("footer.png"), animations: "disabled" });
        }
      }
    }
    if (process.env.SKILLPRESS_SCREENSHOTS && (width === 390 || width === 1440)) {
      await page.goto("/docs");
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: info.outputPath(`documentation-${width}.png`), animations: "disabled" });
    }
  });
}

test("landing, catalog and detail have no serious WCAG violations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const { path } of routes) {
    await page.goto(path);
    await verifyNoMajorViolations(page);
  }
});

test("dark paper theme has no serious WCAG violations", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("skillpress-theme", "dark"));
  for (const { path } of routes) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await verifyNoMajorViolations(page);
  }
});

test("mobile search has no serious WCAG violations when open", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByRole("searchbox", { name: "Search skills" })).toBeFocused();
  await verifyNoMajorViolations(page);
});
