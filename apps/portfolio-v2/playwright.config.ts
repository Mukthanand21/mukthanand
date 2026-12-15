import { defineConfig, devices } from "@playwright/test";

const previewPort = Number(process.env.PLAYWRIGHT_PREVIEW_PORT ?? "4322");
if (!Number.isInteger(previewPort) || previewPort < 1 || previewPort > 65535) {
  throw new Error("PLAYWRIGHT_PREVIEW_PORT must be a valid TCP port.");
}
const baseURL = `http://127.0.0.1:${previewPort}`;

export default defineConfig({
  testDir: "./tests/browser",
  use: { baseURL, javaScriptEnabled: false },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "mobile", use: devices["Pixel 7"] },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --host 127.0.0.1 --port ${previewPort} --ignore-lock`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
