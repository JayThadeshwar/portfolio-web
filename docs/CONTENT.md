# Content guide

All content lives in `src/content/` (long-form, MDX) and `src/data/` (short structured data, TypeScript).
Presentation lives in `src/components/` and `src/layouts/`. Content files never contain layout markup beyond the MDX components listed below.

## Ground rules

1. **No invented facts.** Every metric, date, team size and outcome must come from Jay's knowledge base or from Jay.
2. **Jay's voice.** First person, confident and warm. Expressive phrasing is welcome; this is a personal site, not an application document.
3. **Employer work (AlphaGrep):** performance and scale figures are allowed. Never include monetary figures, internal system/table/column/identifier names, internal protocol names, ticket keys, PR numbers or colleagues' names. Describe internals in plain language ("the instrument identifier mapping table").
4. **Team work:** say clearly what Jay did and what the team or others did.
5. **Hard limits:** the MESA paper is an unsubmitted draft (do not mention it as a publication); no XAI paper exists; C-DAC's ~400,000-student figure is the national initiative's reach, never the experiment's own usage; IVCRM's code was handed over and deployment is unconfirmed; the reference data migration was a team programme and must never be described as having had no rollback.

## Case studies (`src/content/work/*.mdx`, `src/content/projects/*.mdx`)

Frontmatter (validated by `src/content.config.ts`):

```yaml
title: Cutting a daily cache to the instruments that are still live
code: W1                      # W1… for work, P1… for projects
summary: >-                   # 1–2 sentences, max 320 chars
  …
contextLabel: AlphaGrep · 2024–25
context: AlphaGrep Securities
period: Dec 2024 – Apr 2025
role: Proposed the design; built the backfill, lookup and cutover
team: Reference data team
stack: [Python, PostgreSQL, SQLAlchemy]
metrics:                      # up to 3
  - { value: "35.3M → 1.6M", label: rows loaded per run, status: measured }
beforeAfter:                  # optional, used on featured cards
  { label: Rows loaded into the daily cache, before: 35.3, after: 1.6, unit: M rows, status: measured }
award: Winner, Smart India Hackathon 2022   # optional
links:                        # optional
  - { label: Source code, href: "https://github.com/…" }
thumbnail: ../../assets/projects/mesa.png  # optional screenshot (16:10)
thumbnailAlt: …
featured: true
order: 1
disclosure: true              # employer work
teamProgramme: false
draft: false
```

Body sections, as `##` headings in this order (the table of contents is built from them):

1. `## Context`
2. `## My role`
3. `## Constraints`
4. `## Decisions` (2–4 `<Decision>` blocks)
5. `## Validation`
6. `## Outcome`
7. `## What I learned`
8. `## Artifacts` (repo, demo, or "Proprietary; no code available.")

Skip a section only when the knowledge base has nothing for it. Never pad.

### MDX components (available in every case study and post without imports)

| Component | Use |
|---|---|
| `<SidenoteRef n="1" />` | Superscript marker in the text, linked to the note |
| `<Sidenote n="1">Text</Sidenote>` | Note shown in the margin on wide screens, inline below the paragraph on small screens. Place it right after the paragraph containing the marker |
| `<Decision n={1} total={3} decision="…" alternative="…" why="…" />` | A design decision with the alternative considered and the reason |
| `<Figure n={1} caption="…" />` | Diagram frame. Without `src` it renders a placeholder until the diagram is drawn |
| `<BeforeAfter label="…" before={35.3} after={1.6} unit="M rows" status="measured" />` | Before/after bars |
| `<Metric value="up to 63%" label="faster parsing" status="measured" />` | Single metric block |
| `<Callout kind="lesson" title="…">Text</Callout>` | Use at most once per section. `kind`: `note` or `lesson` |

Plain Markdown tables, lists, code blocks and links are styled automatically.

## Posts (`src/content/posts/*.mdx`)

```yaml
title: …
description: …          # max 200 chars; used for SEO and cards
date: 2026-12-06
stream: data-engineering   # data-engineering | ml-ai | cs-systems | career
tags: [postgresql]
draft: false            # drafts are excluded from the build
```

## Structured data (`src/data/`)

| File | Holds |
|---|---|
| `site.ts` | Name, domain, email, social links, navigation, hero copy |
| `timeline.ts` | Career milestones for the hero timeline |
| `range.ts` | The "solutions across industries" index |
| `experience.ts` | Roles for the Work and Resume pages |
| `about.ts` | Education, honours, community, interests |
| `archive.ts` | Smaller projects shown as archive rows |
