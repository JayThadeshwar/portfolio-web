# Content guide

All content lives in `src/content/` (long-form, MDX) and `src/data/` (short structured data, TypeScript).
Presentation lives in `src/components/` and `src/layouts/`. Content files never contain layout markup beyond the MDX components listed below.

## Ground rules

1. **No invented facts.** Every metric, date, team size and outcome must come from Jay's knowledge base or from Jay.
2. **Jay's voice.** First person, warm, conversational and confident. Expressive phrasing and the odd emoji are welcome; this is a personal site, not an application document.
3. **Employer work (AlphaGrep):** performance and scale figures are allowed. Never include monetary figures, internal system/table/column/identifier names, internal protocol names, ticket keys, PR numbers or colleagues' names. Describe internals in plain language ("the instrument identifier mapping table").
4. **Team work:** say clearly what Jay did and what the team or others did.
5. **Hard limits:** the MESA paper is an unsubmitted draft (do not mention it as a publication); no XAI paper exists; C-DAC's ~400,000-student figure is the national initiative's reach, never the experiment's own usage; IVCRM's code was handed over and deployment is unconfirmed; the reference data migration was a team programme and must never be described as having had no rollback.

## Case studies (`src/content/work/*.mdx`, `src/content/projects/*.mdx`)

Frontmatter (validated by `src/content.config.ts`):

```yaml
title: The cache that remembered everything   # human and intriguing, but honest
seoTitle: "Identifier cache redesign: up to 63% faster"   # optional, ≤ 55 chars, quote it
code: W1                      # W1… for work, P1… for projects
summary: >-                   # 1–2 flowing sentences, max 320 chars
  …
contextLabel: AlphaGrep · 2024–25
context: AlphaGrep Securities
period: Dec 2024 – Apr 2025
role: Proposed the design; built the backfill, the new lookup and the cutover
team: Reference data team
stack: [Python, PostgreSQL, SQLAlchemy]
color: blue                   # blue | lime | coral | amber | violet | teal (card and cover colour)
highlight: { value: "up to 63% faster" }   # the big line on the project card
metrics:                      # up to 3 numbers on the cover
  - { value: "35.3M → 1.6M", label: rows loaded into the cache }
award: Winner, Smart India Hackathon 2022   # optional
links:                        # optional
  - { label: Source code, href: "https://github.com/…" }
thumbnail: ../../assets/projects/mesa.png  # optional screenshot (16:10)
thumbnailAlt: …
featured: true
order: 1
disclosure: true              # employer work: shows the disclosure line
teamProgramme: false
draft: false
```

### How a case study should read

A story, told by Jay: a hook, the problem in plain words, what he tried, the turn, the result, what he took away. Headings are human and specific ("The problem nobody noticed"), never a template ("Context", "Constraints", "Outcome"). Make clear what Jay did himself versus the team. Short paragraphs, no bullet dumps, no em dashes, no corporate jargon.

### MDX components (available in every case study and post without imports)

| Component | Use |
|---|---|
| `<Why title="Why I chose this">…</Why>` | A short note on a decision, in the project colour. 1–3 per page |
| `<PullQuote>One memorable sentence.</PullQuote>` | At most one per page |
| `<Callout kind="lesson" title="What I took away">…</Callout>` | At most one per page, near the end (`kind`: `note` or `lesson`) |
| `<Figure n={1} caption="…" />` | Diagram or screenshot frame; without `src` it shows a placeholder |
| `<BeforeAfter label="…" before={35.3} after={1.6} unit="M rows" />` | Before/after bars |
| `<Metric value="up to 63%" label="faster parsing" />` | A single number |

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
