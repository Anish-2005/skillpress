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

test("global search supports shortcuts, arrow navigation, Escape and focus restoration", async ({ page }) => {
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
  await page.keyboard.press("ArrowDown");
  await expect(dialog.getByRole("link", { name: /Shipbrief/i })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/skills\/shipbrief$/);
  await expect(page.getByRole("heading", { level: 1, name: "Shipbrief", exact: true })).toBeVisible();
});

test("mobile menu reaches the catalog", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByLabel("Menu", { exact: true }).click();
  const mobile = page.getByRole("navigation", { name: "Mobile", exact: true });
  await expect(mobile).toBeVisible();
  await mobile.getByRole("link", { name: "Skills", exact: true }).click();
  await expect(page).toHaveURL(/\/skills$/);
  await expect(page.getByRole("heading", { level: 1, name: "Skills", exact: true })).toBeVisible();
  await expect(mobile).toBeHidden();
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
