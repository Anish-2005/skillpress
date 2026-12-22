import { expect, test } from "@playwright/test";

test("featured issues advance on a timer and respect interaction", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");

  const deck = page.locator(".cover-deck");
  await expect(deck).toHaveAttribute("data-rotating", "true");
  await page.clock.runFor(6000);
  await expect(deck).toHaveAttribute("data-publication", "pulsecut");

  const shipbrief = page.getByRole("button", { name: "Shipbrief", exact: true });
  await shipbrief.hover();
  await page.clock.runFor(6000);
  await expect(deck).toHaveAttribute("data-publication", "pulsecut");

  await shipbrief.click();
  await page.mouse.move(0, 0);
  await page.clock.runFor(6000);
  await expect(deck).toHaveAttribute("data-publication", "shipbrief");

  await page.getByRole("button", { name: "Play featured issues" }).click();
  await page.mouse.move(0, 0);
  await expect(deck).toHaveAttribute("data-rotating", "true");
  await page.clock.runFor(6000);
  await expect(deck).toHaveAttribute("data-publication", "rewind");
  await page.clock.runFor(6000);
  await expect(deck).toHaveAttribute("data-publication", "inkframe");

  await page.getByRole("button", { name: "Pause featured issues" }).click();
  await page.mouse.move(0, 0);
  await page.clock.runFor(6000);
  await expect(deck).toHaveAttribute("data-publication", "inkframe");
});

test("featured issues stay manual with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");

  const deck = page.locator(".cover-deck");
  await page.clock.runFor(12000);
  await expect(deck).toHaveAttribute("data-publication", "inkframe");
  await page.getByRole("button", { name: "Pulsecut", exact: true }).click();
  await expect(deck).toHaveAttribute("data-publication", "pulsecut");
});
