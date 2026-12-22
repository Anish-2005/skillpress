import { expect, test } from "@playwright/test";

test("Pulsecut cues seek within the labeled synthetic audio example", async ({ page }) => {
  await page.goto("/skills/pulsecut");
  const cue = page.getByRole("button", { name: /Mark the lift/i });
  await expect(page.getByText("Synthetic audio excerpt", { exact: true })).toBeVisible();
  await cue.click();
  await expect(cue).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("slider", { name: "Excerpt position" })).toHaveValue("4");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  const pause = page.getByRole("button", { name: "Pause", exact: true });
  await expect(pause).toBeVisible();
  await pause.click();
  await expect(page.getByRole("button", { name: "Play", exact: true })).toBeVisible();
});

test("Rewind exposes the bundled checkpoint and full replay as separate choices", async ({ page }) => {
  await page.goto("/skills/rewind");
  const fixtures = page.getByRole("group", { name: "Choose a synthetic fixture" });
  const checkpoint = fixtures.getByRole("button", { name: /Checkpoint after e2/ });
  const replay = fixtures.getByRole("button", { name: /Full replay/ });
  await checkpoint.click();
  await expect(checkpoint).toHaveAttribute("aria-pressed", "true");
  await replay.click();
  await expect(replay).toHaveAttribute("aria-pressed", "true");
  await expect(checkpoint).toHaveAttribute("aria-pressed", "false");
});
