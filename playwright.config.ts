import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.SKILLPRESS_TEST_PORT ?? 3100);
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error("SKILLPRESS_TEST_PORT must be a port between 1024 and 65535");
}
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/browser",
  outputDir: "./test-results/browser",
  reporter: "list",
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 2 : undefined,
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
