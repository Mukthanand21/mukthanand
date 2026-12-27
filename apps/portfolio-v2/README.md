# Portfolio V2 · Field Notes

Run the following commands from `~/Desktop/Portfolio/apps/portfolio-v2/`. Node 24.20.0 and npm 11.19.0 are the reference toolchain. Use `nvm use` if managing Node with nvm. Install the exact dependency graph with `npm ci` from this directory. Keep the application lockfile with future dependency changes.

| Command                                   | Purpose                                                                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `npm run dev`                             | Start the local Astro development server                                                                                 |
| `npm run check`                           | Generate Astro types and check templates and TypeScript                                                                  |
| `npm run lint`                            | Check scripts with Oxlint                                                                                                |
| `npm run format:check` / `npm run format` | Check or apply Prettier formatting, including Astro templates                                                            |
| `npm test`                                | Validate the profile and project content contracts with Vitest                                                           |
| `npm run build`                           | Prerender HTML and assets into the local dist directory                                                                  |
| `npm run preview`                         | Serve the most recent build locally                                                                                      |
| `npm run test:e2e`                        | Build and serve on an available local port, then check static content, focus and overflow in desktop and mobile Chromium |

Before the first browser test, install the matching browser with `PLAYWRIGHT_BROWSERS_PATH=0 npx --no-install playwright install chromium`. Run browser tests with the same environment setting to use the app-local browser installation.

## Desktop and phone preview

Run these commands from this application directory in a regular Linux terminal. For desktop-only development use `npm run dev -- --host 127.0.0.1 --port 4321` and open <http://127.0.0.1:4321/>. To switch to a single server accessible over your trusted local Wi-Fi, first stop this workspace’s tracked instances:

```bash
npm run dev -- stop
npm run preview -- stop
ss -ltnp 'sport = :4321'
```

An empty listener table means the port is available. If a listener remains, identify its working directory and owner before stopping it. For a foreground V2 server, Ctrl+C in its terminal stops it gracefully.

```bash
ip -4 -o addr show dev wlp2s0 scope global | awk '{split($4,a,"/"); print "Mobile URL: http://" a[1] ":4321/"}'
npm run dev:lan
```

Open the printed URL on a phone connected to the same LAN. On a different laptop, use the connected Wi-Fi interface shown by `ip -br -4 addr`. The LAN command listens on all IPv4 interfaces and uses strict port selection. Use Ctrl+C when finished. This workflow needs no router port forwarding, public tunnel or firewall change.

## Selected Work and open source contributions

[ProjectGallery.astro](src/components/ProjectGallery.astro) defines the display order and categories for Selected Work. The mobile gallery shows the first three of six projects at widths up to 570 px. Each category currently has three matches, so choosing Applications or Applied AI displays the entire category.

[Contributions.astro](src/components/Contributions.astro) renders the five entries in [portfolio-contributions.json](../../portfolio-contributions.json) between Selected Work and Technical Skills. The `#contributions` link works from the homepage and project pages. Keep the repository-root JSON available to the build. Its array order controls the shortlist, `summary` supplies the card text, and `description` preserves the longer explanation. Verify the links, merge status and author role before adding an entry.

Both sections use [MobileDisclosure.astro](src/components/MobileDisclosure.astro). Contributions shows its first three cards at widths up to 700 px. Expanding either section moves focus to the first newly visible entry. Collapsing keeps the control in view. With JavaScript disabled, both sections expose every entry and the project filters still work.

To check both controls after editing the gallery or contribution data, run the following command from this directory.

```bash
PLAYWRIGHT_BROWSERS_PATH=0 npx --no-install playwright test tests/browser/project-disclosure.spec.ts tests/browser/contributions.spec.ts
```

## Architecture

- **Rendering.** The homepage and project-detail routes are prerendered as static HTML. The temporary routes request no indexing. Review those directives when publishing. Static HTML supports the reference's reading and navigation experience with JavaScript disabled.
- **Content.** Build-time profile and project collections read local JSON and validate it with schemas. Project entries use optional fields for problem statements, contributions, architecture, media, demonstrations, challenges, testing and learnings, so pages only render documented details. Keep factual contributions and illustrative explanations distinct.
- **Interaction.** The reference contains a three-stage retrieval plate, a local ranking experiment and a doctor-availability toggle. Native TypeScript and SVG can implement each incrementally. Each interactive figure needs accessible controls, a text explanation and reduced-motion behavior.
- **Styling.** Native CSS owns paper, ink, pine, oxide and signal colors, fluid gutters, maximum reading width and a small spacing scale. Geist carries identity and body text. Noto Serif Display italic provides emphasis. The two font binaries and original license notices ship together. Let content determine when columns stack.
- **Build isolation.** This is an independent npm package. The explicit empty Vite PostCSS pipeline prevents discovery of V1's root PostCSS/Tailwind configuration. The build reads the contribution JSON from the repository root. Fonts and other static assets live in this package.
- **Quality.** Astro strict mode checks page and collection types. TypeScript 6.0.3 follows Astro 7.5.0's own checker toolchain. Vitest covers the data contract. Playwright exercises the static build with JavaScript both enabled and disabled.
- **Hosting.** For a future Vercel project, use root directory `apps/portfolio-v2`, build command `npm run build` and output directory `dist`. Static output needs no server adapter. Keep the shared V1 deployment settings intact pending release approval.

The browser suite needs a local HTTP listener and a matching Chromium installation. A successful static build alone does not exercise either server.
