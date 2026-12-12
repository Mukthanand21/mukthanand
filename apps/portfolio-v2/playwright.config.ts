import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4322";

export default defineConfig({
  testDir: "./tests/browser",
  use: { baseURL, javaScriptEnabled: false },
  projects: [
    { name: "desktop", use: devices["Desktop Chrome"] },
    { name: "mobile", use: devices["Pixel 7"] },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --host 127.0.0.1 --port 4322",
    url: baseURL,
    reuseExistingServer: false,
  },
});
