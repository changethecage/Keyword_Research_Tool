# SEO Tools & Reporting

Internal consultant toolkit for our Etsy SEO consultancy. Built as a modular,
desktop-style application designed to grow into the complete consultant suite.

## Tech stack

- **React** + **TypeScript**
- **Vite** (dev server & build)
- **Tailwind CSS** (styling)
- **Node.js** (tooling)

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server (http://localhost:5173)
npm run build   # type-check + production build
npm run lint    # lint the codebase
```

## Architecture

The app is a **modular tool registry**. A persistent shell (left navigation +
content area) renders tools that are registered as self-contained modules.

```
src/
  app/                     App shell, routing, and the module registry
    layout/                AppShell, Sidebar, TopBar
    registry/              ToolModule contract + moduleRegistry
    App.tsx                Router driven by the registry
  modules/                 One folder per tool
    keyword-research/      v0.1 tool: XLSX import + organised keyword bank
      components/
      lib/                 parseSpreadsheet (deterministic), groupKeywords
      index.tsx            ToolModule definition
  shared/                  Cross-module data models, UI, hooks, utilities
    models/                Canonical data models (e.g. Keyword)
    components/            Reusable UI (Card, CollapsibleSection, EmptyState)
    lib/                   Generic helpers (cn)
```

### Adding a new tool

1. Create `src/modules/<tool>/` with an `index.tsx` that exports a `ToolModule`.
2. Register it in `src/app/registry/moduleRegistry.ts`.

The sidebar and router update automatically — no shell changes required. The
planned future tools (Title Generator, Tag Generator, Product Description
Generator, Store Copy Generator, Pricing Calculator, Consultant Assessment,
Report Builder) will each be added this way.

## Keyword Research Tool (v0.1)

Imports a single supported XLSX format and reads columns by position:

| Column | Meaning       | Notes                                     |
| ------ | ------------- | ----------------------------------------- |
| A      | Keyword       | Rows without a keyword are skipped         |
| B      | Search Volume | Values `< 25` are stored as `0`            |
| C      | (ignored)     | Not read                                   |
| D      | Competition   | `Low` / `Medium` / `High` (or 0–1 numeric) |

- Row 1 is treated as a header and skipped.
- Parsing is fully **deterministic** — no AI is used to interpret file contents.
- Keywords are organised into: Primary Opportunities, Easy Entry Terms, Scaling
  Terms, Support Keywords, and Little or No Search Volume (collapsed by default).
- Grouping thresholds in `lib/groupKeywords.ts` are **placeholders** for v0.1.
