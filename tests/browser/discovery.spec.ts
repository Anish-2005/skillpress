import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("search, category, empty state, clear and reload", async ({ page }) => {
  await page.goto("/skills");
  const search = page.getByRole("searchbox", { name: "Find a skill" });
  await expect(page.getByRole("link", { name: "Inkframe", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /^engineering$/i }).click();
  await search.fill("rewind");
  await expect(page).toHaveURL(/category=engineering.*q=rewind/);
  await expect(page.getByRole("link", { name: "Rewind", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Inkframe", exact: true })).toHaveCount(0);

  await page.reload();
  await expect(search).toHaveValue("rewind");
  await expect(page.getByRole("button", { name: /^engineering$/i })).toHaveAttribute("aria-pressed", "true");

  await search.fill("no workflow has this name");
  await expect(page.getByRole("heading", { name: "No matching skills" })).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/\/skills$/);
  await expect(search).toBeFocused();
  await expect(page.getByRole("link", { name: "Inkframe", exact: true })).toBeVisible();

  await page.keyboard.press("Control+k");
  await page.getByRole("searchbox", { name: "Search skills" }).fill("writeguard");
  await page.getByRole("link", { name: "Browse matching skills" }).click();
  await expect(page).toHaveURL(/\?q=writeguard$/);
  await expect(search).toHaveValue("writeguard");
  await expect(page.getByRole("link", { name: "Inkframe", exact: true })).toHaveCount(0);
});

test("global search supports shortcuts, arrow navigation, Escape and focus restoration", async ({ page }, info) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search", exact: true });
  const dialog = page.getByRole("dialog", { name: "Search the collection" });
  const input = dialog.getByRole("searchbox", { name: "Search skills" });
  await trigger.click();
  await expect(input).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press("Control+k");
  await expect(input).toBeFocused();
  await input.fill("Shipbrief");
  if (process.env.SKILLPRESS_SCREENSHOTS) {
    await page.screenshot({ path: info.outputPath("search.png"), animations: "disabled" });
  }
  await page.keyboard.press("ArrowDown");
  await expect(dialog.getByRole("link", { name: /Shipbrief/i })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/skills\/shipbrief$/);
  await expect(page.getByRole("heading", { level: 1, name: "Shipbrief", exact: true })).toBeVisible();
});

test("mobile menu reaches the catalog", async ({ page }, info) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByLabel("Menu", { exact: true }).click();
  const mobile = page.getByRole("navigation", { name: "Mobile", exact: true });
  await expect(mobile).toBeVisible();
  if (process.env.SKILLPRESS_SCREENSHOTS) {
    await page.screenshot({ path: info.outputPath("mobile-navigation.png"), animations: "disabled" });
  }
  await mobile.getByRole("link", { name: "Collection", exact: true }).click();
  await expect(page).toHaveURL(/\/skills$/);
  await expect(page.getByRole("heading", { level: 1, name: "Skills", exact: true })).toBeVisible();
  await expect(mobile).toBeHidden();
});

test("publication view persists and neighboring issues remain navigable", async ({ page }, info) => {
  await page.goto("/skills");
  const gallery = page.getByRole("button", { name: "Gallery", exact: true });
  const index = page.getByRole("button", { name: "Index", exact: true });
  await expect(gallery).toHaveAttribute("aria-pressed", "true");
  await index.click();
  await expect(page.locator('[data-view="index"]')).toBeVisible();
  await expect(page).toHaveURL(/view=index/);
  if (process.env.SKILLPRESS_SCREENSHOTS) {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath("publication-index.png"), animations: "disabled", fullPage: true });
  }
  await page.goto("/skills");
  await expect(index).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Inkframe", exact: true }).click();
  const neighbors = page.getByRole("navigation", { name: "Neighboring publications" });
  await neighbors.getByRole("link", { name: /next publication pulsecut/i }).click();
  await expect(page).toHaveURL(/\/skills\/pulsecut$/);
  await neighbors.getByRole("link", { name: /previous publication inkframe/i }).click();
  await expect(page).toHaveURL(/\/skills\/inkframe$/);
});

test("theme selection carries across articles and reload", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /^skillpress$/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /open inkframe, publication/i })).toBeVisible();
  const root = page.locator("html");
  const hero = page.locator(".press-hero");
  const readSurfaces = () => hero.evaluate((element) => [
    element, document.querySelector(".site-header")!, document.querySelector(".cover-deck")!,
  ].map((surface) => getComputedStyle(surface).backgroundColor));
  const lightSurfaces = await readSurfaces();
  const theme = page.getByRole("button", { name: "Dark theme", exact: true });
  await theme.click();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(theme).toHaveAttribute("aria-pressed", "true");
  await expect(root).not.toHaveAttribute("data-theme-transition", /.+/);
  await expect.poll(async () => {
    const darkSurfaces = await readSurfaces();
    return darkSurfaces.every((surface, index) => surface !== lightSurfaces[index]);
  }).toBe(true);
  if (process.env.SKILLPRESS_SCREENSHOTS) {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath("dark-home.png"), animations: "disabled" });
  }
  await page.goto("/docs");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the theme switch skips animation when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => {
    document.startViewTransition = () => {
      document.documentElement.dataset.testTransitionStarted = "true";
      throw new Error("Unexpected theme animation");
    };
  });
  await page.getByRole("button", { name: "Dark theme", exact: true }).click();
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(root).not.toHaveAttribute("data-test-transition-started", "true");
});

test("the mobile cover picker brings a publication forward and opens it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const picker = page.getByRole("group", { name: "Select a publication" });
  const pulsecut = picker.getByRole("button", { name: "Pulsecut" });
  await pulsecut.click();
  await expect(pulsecut).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: /Read publication.*Pulsecut/ }).click();
  await expect(page).toHaveURL(/\/skills\/pulsecut$/);
});

test("skill detail supports copying and downloads a versioned ZIP", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/skills/inkframe");
  await expect(page.getByRole("heading", { level: 1, name: "Inkframe", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "File explorer", exact: true })).toBeVisible();
  const source = page.locator("#files details").filter({ has: page.getByText("SKILL.md", { exact: true }) });
  await source.locator("summary").click();
  await expect(source.locator("pre")).toBeVisible();
  await page.getByRole("button", { name: "Copy starter prompt", exact: true }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("Use Inkframe");
  await page.getByRole("button", { name: "Copy command", exact: true }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("inkframe");

  const initiated = page.waitForEvent("download");
  await page.getByRole("link", { name: /Download skill/i }).click();
  const download = await initiated;
  expect(download.suggestedFilename()).toMatch(/^inkframe-\d+\.\d+\.\d+\.zip$/);
  expect(await download.failure()).toBeNull();
  const archive = await readFile(await download.path());
  expect(archive.subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
});

test("unknown skill renders the custom 404", async ({ page }) => {
  const response = await page.goto("/skills/a-skill-that-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("main").getByRole("link", { name: /skills/i }).first()).toBeVisible();
});

test("Inkframe bundled sample steps through actual drawn frames", async ({ page }) => {
  await page.goto("/skills/inkframe");
  const player = page.locator('iframe[title="Inkframe bundled playback sample"]');
  await player.scrollIntoViewIfNeeded();
  const sample = player.contentFrame();
  const frame = sample.locator("#num");
  await expect(frame).toHaveText("1 / 24");
  await sample.getByRole("button", { name: "+1", exact: true }).click();
  await expect(frame).toHaveText("2 / 24");
  await sample.getByRole("button", { name: "−1", exact: true }).click();
  await expect(frame).toHaveText("1 / 24");
});

test("complete collection downloads as a versioned ZIP", async ({ page }) => {
  const { version } = JSON.parse(await readFile("package.json", "utf8"));
  await page.goto("/skills");
  const initiated = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download collection", exact: true }).click();
  const download = await initiated;
  expect(download.suggestedFilename()).toBe(`skillpress-${version}-collection.zip`);
  const archive = await readFile(await download.path());
  expect(archive.subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
});
