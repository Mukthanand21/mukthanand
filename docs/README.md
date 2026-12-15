# Field Notes development workspace

Use `~/Desktop/Portfolio` on branch `v2/field-notes`. The branch shares history with V1 from local commit `6e8148a2f53ac8b8f9c96b4a221d8224ca403992`. The root package and deployment files belong to V1.

| Path                                                    | Role                                                                                                                                             |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [apps/portfolio-v2/](../apps/portfolio-v2/README.md)    | Independent npm package. Astro 7.5.0 generates static HTML from typed content. TypeScript 6.0.3, native CSS and local fonts form the foundation. |
| [design/field-notes/](../design/field-notes/index.html) | Living visual reference. Open the three HTML pages directly to inspect layout, engineering illustrations and interactions.                       |
| [docs/](./)                                             | V2 development decisions and verification notes.                                                                                                 |

## Local development

From `~/Desktop/Portfolio/apps/portfolio-v2/`, use Node 24.20.0 and npm 11.19.0. Run `npm ci` for a new checkout and `npm run dev` to start the app. Use `npm run format:check`, `npm run lint`, `npm run check` and `npm test` before building with `npm run build`. Serve the resulting `dist/` with `npm run preview`. Browser setup and commands are in the [application guide](../apps/portfolio-v2/README.md).

## Incremental development

See the [living creative direction](creative-direction.md) for first-viewport typography, composition and review criteria.

The baseline contains the identity and contact route, a validated profile collection and Field Notes typography and color tokens. Develop one approved section, case study or interaction at a time. Compare it with the reference at desktop and mobile widths, verify the content and keyboard behavior, and record deliberate changes to the design. Keep illustrative data clearly labeled.

## Baseline validation

Formatting, lint, strict TypeScript, Astro diagnostics, unit tests and the static build passed. Live dev and preview HTTP responses and the desktop/mobile Playwright assertions still require an environment that allows loopback listeners and has the matching Chromium build. Production hosting settings and the deployed V1 revision remain unverified.

## Homepage first-impression refinement · 2026-12-14

The hero returns to the warm paper canvas and open composition from the earlier homepage. The headline is “Mukthanand” in a stronger, upright Geist face; the role, introduction and actions remain prominent without a full forest-green panel. The banner now illustrates a software system moving from data through services to a human-facing interface, rather than a city landmark. The M mark is monochrome, the extra full-name caption is removed, and the introduction describes full-stack applications, backend services, applied AI and open-source projects.

The first responsive review caught the mobile diagram hidden inside the desktop-only SVG group. It is now a separate, simplified data/API/interface map. Visual review confirmed the mobile grouping at 390px and the full diagram at desktop width.

Verification: scoped Prettier check passed; `npm run check` passed with no diagnostics; `npm run lint` passed; `npm test` passed (2 tests); and `npm run test:e2e` passed (10 desktop/mobile tests, including its production build).

## Skills icon assets · 2026-12-14

The skills list preserves the original icon colors and adds local Simple Icons
marks where available. The AWS mark is from Font Awesome Free 6.7.2. Concepts
and technologies without a matching mark remain text-only. Sources and license
files are in [`public/skills/licenses/`](../apps/portfolio-v2/public/skills/licenses/).

## Hero role rotation · 2026-12-14

The hero name now leads into a rotating “Backend Engineer,” “Full Stack
Developer” and “Open Source Contributor” line. Location sits below it with a
quiet pin icon; the icon is decorative, and the screen-reader text contains all
three roles. Rotation stops when reduced motion is enabled.

Verification: scoped Prettier check passed; `npm run check` reported no
diagnostics; `npm run lint`, `npm test` (2 tests) and `npm run build` passed.
Three focused Playwright checks passed for the role sequence, reduced-motion
behavior, location placement and static HTML. They used a temporary config
against the local dev server because the default browser-test port was occupied;
the temporary config was removed afterward. Desktop and mobile hero layouts
were visually reviewed.

## Below-the-fold image loading · 2026-12-14

Skill icons now use native lazy loading. Experience certificate images already
used it; the first-screen artwork remains eager, and project illustrations are
inline SVG rather than image requests.

Verification: `npm run check`, `npm run lint`, `npm test` (2 tests),
`npm run build` and scoped Prettier checks passed. The focused Playwright check
for lazy-loaded skill icons passed (1 test) against the local dev server. A
production preview could not start because another Astro preview instance
already held Astro’s preview lock on port 4322; the production build itself
passed.

## Astronaut route-finding banner · 2026-12-14

The supplied JPG remains unchanged as the source artwork. Four window layers
and the AI robot float independently over a cleaned background; the robot’s
label and dotted route remain in place. The laptop glow and a few stars move
subtly, and the duplicate moving route lights have been removed. The complete
20:9 composition stays visible on mobile, and all motion stops when reduced
motion is requested. The previous default desk artwork remains available at
`/previous-homepage/`; its original component was left unchanged.

Verification: `npm run check`, `npm run lint`, `npm test` (2 tests),
`npm run build`, scoped Prettier checks and desktop/mobile browser review
passed. The focused banner assertions passed in desktop and mobile Chromium
(4 tests). Whole-app `npm run format:check` still flags the existing
`public/skills/licenses/SIMPLE-ICONS-LICENSE.md`; the license was not changed.

## Project detail polish · 2026-12-15

The Ask Your Corpus case study expands “Bring Your Own Key (BYOK)” on first
use. Swecha eHRS lists Vitest and React Testing Library in its stack, and
MediFlow.ai labels its decision section “Implementation History.” Architecture
card descriptions are more concise on narrow screens, and the demonstration
section uses the neutral heading “Demo.”

The default browser-test command now reserves an available loopback port and
passes it consistently to Playwright workers, avoiding collisions with a
running preview. The runner still builds and serves the production output for
desktop and mobile tests.

Verification: formatting, lint, Astro/TypeScript checks, unit tests (5),
production build (10 static pages) and desktop/mobile Playwright tests (52)
passed. The production preview used the runner-assigned port; the existing
development server on port 4321 was left unchanged.
