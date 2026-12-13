import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  vite: {
    server: { strictPort: true },
    // V1 has a PostCSS config in the repository root. V2 uses native CSS.
    css: { postcss: { plugins: [] } },
  },
});
