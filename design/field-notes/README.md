# Field notes — a working portfolio demo

A new static portfolio concept built around one idea: **software is a handoff**.

Two field notes follow that idea:

- **Ask Your Corpus** — a question reaching its source through a retrieval path.
- **Swecha eHRS** — a change reaching the next volunteer at a medical camp.

The art direction borrows the isometric annotated-plate language of the earlier *Refined Engineering Atlas* concept, but the structure, copy, illustrations, typography system, interaction and case studies are new.

## Run it

No build, server or dependency is required.

```sh
cd portfolio-field-notes
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Opening `index.html` directly also works.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Hero with an interactive retrieval plate, two field-note cards, experience, other work, contact. |
| `corpus.html` | Retrieval case study: the three-stage path, contribution boundary, a working local ranking instrument, evidence. |
| `ehrs.html` | Medical-camp case study: a field record, a shared-state flow, a working unregister/restore handoff demo, contribution boundary, evidence. |

## What is new compared with the earlier concepts

- **Work first.** The two case studies sit just below the hero, and the hero plate links straight into the Corpus note.
- **A thesis, not a theme.** Both case studies are about the same engineering question: what happens between an action and the next person who sees it?
- **One visual grammar, two systems.** The same isometric plate language describes passages and camp stations.
- **A real instrument.** The retrieval demo is embedded in the case study rather than used as a homepage gimmick. It runs locally and explains its limits.
- **Sans-led identity.** Geist carries the name and headings; the serif is reserved for a few italic turns. This avoids the earlier serif-everywhere “designer portfolio” reading.
- **Name at human scale.** The name is large, but the project evidence is visible without scrolling past a full-screen title.

## Interaction

- Retrieval plate: three stage buttons move a query token and update the explanation.
- Ranking instrument: edit the query, change exact-word weight, or use the example chips.
- eHRS demo: unregister and restore Doctor A; the volunteer view and next-volunteer message update.
- All interactions work without a server, respect `prefers-reduced-motion`, and use native buttons with `aria-pressed` / `aria-live`.

## Honesty notes

- Illustrations are conceptual. They do not show production data or execute PostgreSQL.
- The ranking score is an illustrative combination of word coverage and character-trigram similarity over five synthetic passages. It is not a benchmark.
- Upstream repository links establish project context, not authorship of every change in a shared codebase.
- The internship certificate is local. Résumé, repository and project links are external.

## Files

```
index.html · corpus.html · ehrs.html
assets/site.css · assets/site.js
assets/geist.woff2 · assets/NotoSerifDisplay-Regular.woff2 · assets/NotoSerifDisplay-Italic.woff2
assets/viswam-internship.png
assets/Geist-LICENSE.txt · assets/Noto-LICENSE.txt
```

Fonts: Geist (SIL OFL) and Noto Serif Display (SIL OFL); license files are included.
