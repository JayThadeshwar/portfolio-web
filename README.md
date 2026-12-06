# jay-thadeshwar.tech

Personal website of Jay Thadeshwar: work, projects and writing.

Static site built with [Astro](https://astro.build) and MDX. No backend, no client framework; a few small scripts add progressive enhancements (theme switch, annotations, timeline keyboard navigation, copy button).

## Requirements

- Node.js **22.23.4 or newer** (see `.nvmrc`; `nvm use` picks it up)

## Commands

| Command | Does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 (drafts visible) |
| `npm run check` | Type-check Astro, TypeScript and content schemas |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run verify` | `check` + `build`; run before every push |
| `node scripts/generate-icons.mjs` | Regenerate favicons and the default Open Graph image |

## Structure

```
src/
  content/          MDX content (case studies in work/ and projects/, posts/)
  content.config.ts Content schemas (zod); the build fails on invalid frontmatter
  data/             Short structured content (site, timeline, range, experience, about, archive)
  components/
    global/         Header, footer, theme toggle, SEO head
    home/           Annotated hero, timeline tape, range index
    case-study/     Decision, Figure, Metric, BeforeAfter, Sidenote, TOC, meta
    lists/          Featured cards, project rows, post list, topic filter
    ui/             Shared small pieces (section header, portrait, copy button)
  layouts/          Base, index, case study and post layouts
  pages/            Routes
  styles/           Design tokens, global and code styles
  assets/fonts/     Self-hosted Latin subsets (SIL Open Font License, see LICENSE-*.txt)
public/             Static files (favicons, Open Graph image, CNAME)
docs/CONTENT.md     How to write content, and the factual rules for it
```

Design decisions come from the approved design specification (Direction A, "Ledger"): dark by default with a light theme, Newsreader / Inter / JetBrains Mono, one accent colour, WCAG 2.2 AA.

## Adding content

See [docs/CONTENT.md](docs/CONTENT.md). In short: add an `.mdx` file to `src/content/posts/` (or `work/`, `projects/`), fill in the frontmatter, and run `npm run verify`.

### Pending assets

- **Portrait:** add the photo under `src/assets/` and pass it to `Portrait` (currently a monogram placeholder).
- **Diagrams:** pass `src` to `<Figure>` in each case study (currently placeholders).
- **Screenshots:** set `thumbnail` in a case study's frontmatter.
- **Resume PDF:** put it in `public/` and set `resumePdf` in `src/data/site.ts`.

## Deployment

Any static host works (output is plain files in `dist/`). `public/CNAME` is set for GitHub Pages on `jay-thadeshwar.tech`.
