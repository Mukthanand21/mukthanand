import { defineConfig } from "astro/config";

const origin = process.env.SITE_URL?.trim();
const production = process.env.VERCEL_ENV === "production";
if (origin) {
  const url = new URL(origin);
  if (
    url.protocol !== "https:" ||
    url.href !== url.origin + "/" ||
    url.hostname === "localhost" ||
    url.hostname.endsWith(".localhost") ||
    url.hostname.startsWith("127.") ||
    url.hostname === "[::1]"
  ) {
    throw new Error("SITE_URL must be a public HTTPS origin without a path.");
  }
}

export default defineConfig({
  output: "static",
  site: origin || undefined,
  integrations: [
    {
      name: "portfolio-routes",
      hooks: {
        "astro:config:setup"({ injectRoute, command }) {
          if (!production || command === "dev") {
            for (const design of [
              "illustrated-desk",
              "previous-homepage",
              "system-map",
            ]) {
              injectRoute({
                pattern: "/" + design,
                entrypoint: "./src/designs/" + design + ".astro",
              });
            }
          }
          if (origin) {
            injectRoute({
              pattern: "/sitemap.xml",
              entrypoint: "./src/sitemap.ts",
            });
          }
        },
      },
    },
  ],
  vite: {
    define: {
      "import.meta.env.PRODUCTION_DEPLOYMENT": JSON.stringify(production),
    },
    server: { strictPort: true },
    // V1 has a PostCSS config in the repository root. V2 uses native CSS.
    css: { postcss: { plugins: [] } },
  },
});
