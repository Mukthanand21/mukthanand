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

The baseline contains the identity and contact route, validated profile and project collections, and Field Notes typography and color tokens. Project detail routes are generated from the project collection; optional fields keep undocumented content out of the page. Develop one approved section, case study or interaction at a time. Compare it with the reference at desktop and mobile widths, verify the content and keyboard behavior, and record deliberate changes to the design. Keep illustrative data clearly labeled.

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

The December 15 homepage refinement sizes the desktop astronaut banner against
viewport height while preserving the 20:9 frame. At phone widths, each skill
category uses the full row. Hero roles share a grid cell throughout rotation.
The introduction and Viswam AI entry now describe a broader range of engineering
work. The Simple Icons license is excluded from Prettier by its exact path.

Local verification passed for build, Astro check, lint, formatting and both
unit tests. The sandbox denied the preview server's local socket and Chromium
startup. Browser assertions, frame timing and fresh screenshots remain unverified.

The subsequent Professional Experience update groups Viswam AI work by medical-camp
software, Corpus backend integration and open-source delivery. The local November
résumé, internship credentials and public eHRS account informed the copy.
The latest update uses candidate-supplied contribution figures and identifies
Corpus product ownership and frontend coordination as reported responsibilities.
Skillbanc’s June–July 2024 dates match its completion certificate.

Build, Astro check, lint, formatting and both unit tests passed. The sandbox
blocked the Playwright preview listener. Firefox rendered the local production
build for visual review at 1366px and 390px widths. Section captures are in
`screenshots/experience-refinement/`.

## Experience labels and project case studies

The Viswam AI figures remain candidate-reported: 17 merge requests, 7 projects,
40+ issues, 300+ commits and 2 hackathons. The page labels them “Internship in
numbers”; they are not independently audited. “Team coordination” retains the
reported Corpus product-owner work and frontend-team growth from three to six.
Both internship certificates remain linked to their local source assets:
`public/credentials/viswam-internship.png` and
`public/credentials/skillbanc-internship-certificate.pdf` (with its PNG
preview). Skillbanc’s June–July 2024 dates follow the completion certificate.

Six project pages now use the validated projects collection, static route and
reusable ProjectDetail component. Their stable order matches the homepage, and
each project card links to its detail page. Stack icons share the homepage skill
icon map; previous/next links follow the same order. Architecture diagrams use
the documented components and are explicitly illustrative. Existing project
card art is reused on the pages with captions identifying synthetic previews;
the MediFlow inventory illustration keeps its existing caption.

The case studies draw from the Corpus client repository, Corpus API
documentation and profile; the Swecha eHRS frontend and backend repositories;
the Scheme Saathi repository and Telegram bot; the FAQSense repository and live
app; the MediFlow.ai repository; and the Manim Templates repository. Internship
experience records provide individual-contribution details for Corpus, eHRS,
FAQSense and Manim. Scheme Saathi has no documented individual contribution, so
its contribution section is omitted. Shared-codebase work is attributed only
where described in the experience record.

Remaining content gaps: Ask Your Corpus has no project-specific demo or
retrieval evaluation results; eHRS has no production screenshots, demo or
documented test counts/results; Scheme Saathi has no individual-role attribution
or documented test/evaluation results; FAQSense has no test/evaluation results
or project-specific screenshots; MediFlow.ai has no model-evaluation results or
project screenshots in the V2 app; and Manim Templates has no rendered lesson
examples or documented testing outcomes. Synthetic previews are not presented
as product screenshots, and no performance metrics are inferred from them.

Verification on 2026-12-15: `npm run check`, `npm run lint`,
`npm run format:check`, `npm test` (4 tests) and `npm run build` passed; the
build generated all six project routes. Desktop and mobile Playwright coverage
passed (48 tests) with `npm run test:e2e -- --config=playwright.local.config.ts`.
The default test port, 4322, was already occupied, so the suite used a temporary
config on 4328; that config was removed after testing. Desktop and mobile
captures of the Ask Your Corpus case study were reviewed.

## Mobile navigation flash · 2026-12-15

The mobile no-JavaScript navigation fallback appeared briefly before the
interactive menu initialized, making route changes look like the hamburger menu
was opening and closing. SiteHeader now marks JavaScript before rendering the
header, and mobile CSS hides that fallback only during initialization; the
no-JavaScript navigation remains available.

Verification: Astro/TypeScript checks, lint, formatting, four unit tests and the
production build passed. All 50 desktop/mobile Playwright tests passed against
the existing V2 dev server on port 4321. A temporary test config without a
webServer entry was removed after the run, so browser tests did not start a
second site server.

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

## Architecture diagrams and project actions · 2026-12-15

Each case study now renders one project-specific inline SVG diagram instead of
architecture cards. Every diagram keeps its own palette, texture, rounded nodes
and shadows, with desktop and compact layouts; the compact layout is used at
760px and below. A unit test keeps connectors, nodes and canvases in bounds and
rejects connector labels that collide with nodes or canvas edges. Connector
labels carry a shared plate size, so the geometry test and the renderer agree.

Fixes from visual review: the Ask Your Corpus diagram connects React directly to
the LLM providers, because the BYOK key is client-side configuration rather than
a service; its legend note explains the dashed browser path. FAQSense gained
space around the “Shared retrieval core” heading, connector labels are larger on
compact layouts, and return-path labels now sit on their own connectors instead
of floating beside them. SVG `<title>` tooltips were removed so hovering a node
never covers the artwork; the diagram exposes one `aria-label` and a described
node list instead.

Homepage project cards place “View project” and the repository/demo links in one
action row, vertically centred, with 44px targets. The row wraps only when the
card is too narrow for both. Repository links use a branch icon. Scheme Saathi’s
preview now shows its text chat instead of a voice waveform, matching its case
study. Clickable previews never wrap an interactive control.

Playwright’s preview server passes `--ignore-lock`. Astro 7 auto-backgrounds
`astro preview` when an agent runs it, which made Playwright report that the web
server exited early; the flag keeps one foreground server for the run.

Verification: formatting, lint, Astro/TypeScript checks, unit tests (9),
production build (10 static pages) and desktop/mobile Playwright tests (58)
passed. Screenshots at 1366px, 390px and 320px were reviewed; they confirm
aligned action rows, single-row actions at 1366/390, wrapping at 320 with 44px
targets, and connector labels clear of nodes.

## Selected Work filters · 2026-12-15

The Selected Work filter is a row of compact pills instead of a segmented
control: forest green (`--pine`) for the active filter, a `--rule` outline for
inactive ones, 44px targets, and 150ms background/border/colour transitions on
hover, focus and selection. The group sits beside the heading on desktop and
stacks below it at 570px and narrower. “AI & retrieval” is now “Applied AI”.
Filtering still uses the same radio inputs, so behaviour and the no-JavaScript
fallback are unchanged; the pills wrap rather than overflow at 320px.

Verification: formatting, lint, Astro/TypeScript checks, unit tests (9),
production build (10 static pages) and desktop/mobile Playwright tests (64)
passed, including new checks for pill styling, heading placement and 320px fit.

## Interaction feedback · 2026-12-15

Case studies mark Work as the current location: the header link carries
`aria-current="location"`, which shows the same oxide underline used for hover
and keyboard focus. On the homepage the underline follows native `:target`, so
it appears after a section link is used without tracking manual scrolling.

Linked project previews gain one soft shadow that deepens on hover or focus. The
artwork lift now applies only to linked previews and only on devices with a fine
pointer, so the interactive eHRS roster no longer shifts while its radios are
used. Certificate thumbnails scale to 1.02 on fine-pointer hover and on keyboard
focus while their caption stays put; the focus outline remains around the link.

CTA arrows move 3px in their pointing direction (right, up-right, down) with
`transform`, leaving the label and hit area unchanged. The gallery primary
action and filter pills scale to 0.97 while pressed. Reduced motion keeps the
underline, colour and focus feedback but removes the new transforms and their
transitions; the rules are scoped to these controls, so the astronaut animation
keeps its existing reduced-motion behaviour. Skill chips were left alone.

Verification: formatting, lint, Astro/TypeScript checks, unit tests (9),
production build (10 static pages) and desktop/mobile Playwright tests (76)
passed, including new coverage for the Work indicator, `:target`, preview
shadow, steady roster, arrow motion, press scale, certificate focus and reduced
motion.

## V2 browser identity

The favicon uses an ivory italic serif M with a peach finishing stroke on pine, echoing the Field Notes headings. From `apps/portfolio-v2/`, run `node scripts/render-identity.mjs` with Playwright Chromium installed to regenerate the PNG icons and 1200 × 630 social preview. The renderer uses the local JPG and fonts. Run `npm run build` afterward.

### V2 production indexing and discovery

Run the commands below from `apps/portfolio-v2/`. Set `SITE_URL` to the final public HTTPS origin with no path. Astro uses this single value for canonical links, Open Graph URLs, social images, homepage structured data and sitemap discovery. There is no automatic hostname fallback. Without an origin the build keeps `noindex`, uses root-relative images and omits canonical links, Open Graph page URLs, the sitemap and its robots entry.

Only a production build with both `VERCEL_ENV=production` and a configured `SITE_URL` enables indexing for the homepage and project collection. Keep the deployment marker scoped to production. Local and preview builds retain the three design routes from `src/designs/`. Production builds exclude them even when the origin is absent. Crawlers can read the page-level directives in every environment.

Use the reserved example origin for local verification only. Inspect each build before starting the next one because Astro replaces `dist/`.

```bash
VERCEL_ENV=preview SITE_URL=https://portfolio.example npm run build
VERCEL_ENV=production SITE_URL=https://portfolio.example npm run build
npm run build
```

Verified generated HTML with and without an origin in preview and production, plus the default local build. All ten preview pages and all ten local pages stayed non-indexable. The seven production pages became indexable only with the origin configured. Checked canonical and social metadata, project summaries, the homepage JSON-LD graph and the seven sitemap URLs referenced through `robots.txt`. Live crawler access and social previews remain unverified.

For the SEO changes, `npm run lint`, `npm run format:check`, `npm test` (9 tests) and `PLAYWRIGHT_BROWSERS_PATH=0 npm run test:e2e` (80 tests) passed. The browser suite required a local port outside the sandbox. `npm run check` reported only the existing clipboard deprecation hint.

## Footer signature and browser verification

The existing signature draws once when it scrolls into view. The replay button supports touch and keyboard input. Reduced motion leaves the complete signature visible and hides the replay button.

From `apps/portfolio-v2/`, `npm run format:check`, `npm run lint`, `npm test`, `npm run build` and `npm run test:e2e` passed (9 unit and 80 browser tests). The first browser run exposed a selector matching both navigation buttons. The updated tests check the opener and closer individually and cover signature replay, reduced motion and browser identity assets. `npm run check` reported no errors or warnings and one deprecation hint for the legacy clipboard fallback.

## V2 homepage performance

The banner and role rotator observe their own viewport intersection and document visibility. CSS pauses the existing animation timelines. Reduced motion still disables animation and selects the first role. The homepage alone preloads the astronaut underlay. In a three-run mobile Lighthouse trial the median LCP was 2.33 s without the preload and 1.73 s with it.

Asset maintenance from `apps/portfolio-v2/` uses offline tools only. Preserve the original artwork, licenses and certificate links.

- Convert the four `public/illustrations/window-*.png` files to lossless WebP with alpha. All visible decoded pixels matched the originals. Combined size fell from 181,237 to 112,758 bytes.
- Crop Viswam at (392, 43) with side 96 and Skillbanc at (54, 47) with side 248 from the original PNGs. Resize to 96 px square using Lanczos and export lossless WebP. Certificate previews use 336 px wide WebP at quality 90.
- Keep the two full WOFF2 files for fallback and regenerate the Latin files when the originals change. The CSS ranges in `src/styles/global.css` separate the subsets from the full faces. With FontTools and Brotli available outside the app, run the following.

```bash
for font in public/fonts/{geist,NotoSerifDisplay-Italic}.woff2; do
  python3 -m fontTools.subset "$font" --flavor=woff2 \
    --unicodes='U+0000-024F,U+0300-036F,U+1E00-1EFF,U+2000-27FF,U+FEFF,U+FFFD' \
    --layout-features='*' --name-IDs='*' --output-file="${font%.woff2}-latin.woff2"
done
```

After `npm run build`, Lighthouse 13.8.0 ran against gzip-served local static snapshots, alternating the original and final builds three times per device using the same Chromium process and Lighthouse presets. These are lab medians. The local build intentionally used noindex.

| Profile | Performance | LCP (ms) | CLS | TBT (ms) | Transfer (bytes) |
| --- | --- | --- | --- | --- | --- |
| Mobile before | 94 | 2707 | 0.00066 | 166 | 985263 |
| Mobile after | 99 | 1731 | 0.00066 | 93 | 553078 |
| Desktop before | 99 | 824 | 0.00075 | 0 | 985263 |
| Desktop after | 100 | 705 | 0.00075 | 0 | 573301 |

At widths of 390 and 1440 px all six project pages matched the baseline screenshots pixel for pixel under reduced motion. Homepage text and page dimensions matched. The thumbnail and logo assets changed. All previously supported characters in the rendered text retained their font metrics.

Three-second Chromium samples at 390 and 1440 px measured renderer main-thread task time. Mobile visible/offscreen/hidden changed from 707/649/3 ms to 629/2/2 ms. Desktop changed from 711/743/4 ms to 636/2/60 ms. The desktop hidden sample increased despite all 20 banner animations pausing and the role remaining constant. These individual samples do not establish background CPU or battery savings. Actual tab switching was verified with Chromium outside Playwright focus emulation.

From `apps/portfolio-v2/`, `npm run format:check`, `npm run lint`, `npm run check`, `npm test` (9 tests) and `PLAYWRIGHT_BROWSERS_PATH=0 npm run test:e2e` (82 tests) passed. Astro retained the existing clipboard deprecation hint. Local ports and browser execution required permission outside the sandbox. No field data was collected.

### Open source contributions and mobile project gallery · 2026-12-27

[Selected Work and open source contributions](../apps/portfolio-v2/README.md#selected-work-and-open-source-contributions) share a keyboard-accessible disclosure. The gallery uses its single-column breakpoint of 570 px and Contributions uses 700 px. Each section initially shows three entries on phones. The unfiltered gallery and all contributions remain available without JavaScript.

The [approved JSON](../portfolio-contributions.json) is a build input at the repository root. Five cards link to six authored GitLab MRs and one authored GitHub PR. All seven URLs returned HTTP 200 during verification. The Ask Your Corpus card covers Server !179 only. The analytics card describes one leaderboard endpoint because the caller’s rank is queried separately. The internship statistic remains 17 merged MRs pending reconciliation with the 14 publicly verified authored merges.

Chromium checks at 360, 390, 430, 768, 1280 and 1440 px confirmed matching horizontal margins across Selected Work, Contributions and Technical Skills. The gallery also switched correctly at 570 and 571 px. In mobile touch emulation, expanding either section with its button centered preserved the scroll position. Collapsing moved the button by less than one CSS pixel. Contribution links and disclosure controls measured at least 44 × 44 CSS pixels.

From `apps/portfolio-v2/`, run `npm run build` separately from `PLAYWRIGHT_BROWSERS_PATH=0 npm run test:e2e` because the browser suite rebuilds `dist`. The six focused gallery and contribution browser checks passed.

Before commit, `npm run format:check`, `npm run lint`, `npm run check` and `npm test` (9 tests) passed. Astro retained the existing clipboard deprecation hint. `PLAYWRIGHT_BROWSERS_PATH=0 npm run test:e2e` built the site and passed all 88 browser tests.
