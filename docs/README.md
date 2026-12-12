# Field Notes development workspace

Use `~/Desktop/Portfolio` on branch `v2/field-notes`. The branch shares history with V1 from local commit `6e8148a2f53ac8b8f9c96b4a221d8224ca403992`. The root package and deployment files belong to V1.

| Path | Role |
| --- | --- |
| [apps/portfolio-v2/](../apps/portfolio-v2/README.md) | Independent npm package. Astro 7.5.0 generates static HTML from typed content. TypeScript 6.0.3, native CSS and local fonts form the foundation. |
| [design/field-notes/](../design/field-notes/index.html) | Living visual reference. Open the three HTML pages directly to inspect layout, engineering illustrations and interactions. |
| [docs/](./) | V2 development decisions and verification notes. |

## Local development

From `~/Desktop/Portfolio/apps/portfolio-v2/`, use Node 24.20.0 and npm 11.19.0. Run `npm ci` for a new checkout and `npm run dev` to start the app. Use `npm run format:check`, `npm run lint`, `npm run check` and `npm test` before building with `npm run build`. Serve the resulting `dist/` with `npm run preview`. Browser setup and commands are in the [application guide](../apps/portfolio-v2/README.md).

## Incremental development
See the [living creative direction](creative-direction.md) for first-viewport typography, composition and review criteria.

The baseline contains the identity and contact route, a validated profile collection and Field Notes typography and color tokens. Develop one approved section, case study or interaction at a time. Compare it with the reference at desktop and mobile widths, verify the content and keyboard behavior, and record deliberate changes to the design. Keep illustrative data clearly labeled.

## Baseline validation

Formatting, lint, strict TypeScript, Astro diagnostics, unit tests and the static build passed. Live dev and preview HTTP responses and the desktop/mobile Playwright assertions still require an environment that allows loopback listeners and has the matching Chromium build. Production hosting settings and the deployed V1 revision remain unverified.
