import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site:
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined),
  vite: {
    server: { strictPort: true },
    // V1 has a PostCSS config in the repository root. V2 uses native CSS.
    css: { postcss: { plugins: [] } },
  },
});
