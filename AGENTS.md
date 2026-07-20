# AGENTS.md

## Project overview

Internal, modular consultant toolkit for an Etsy SEO consultancy. Built with
React + TypeScript + Vite + Tailwind CSS. v0.1 ships a single tool: the Keyword
Research Tool. New tools are added as self-contained modules under
`src/modules/<tool>/` and registered in `src/app/registry/moduleRegistry.ts`;
the sidebar and router are generated from that registry. See `README.md` for the
full architecture and the standard `npm` scripts (`dev`, `build`, `lint`).

## Cursor Cloud specific instructions

- Dependencies are installed with `npm install` (the update script). Standard
  commands live in `package.json`: `npm run dev` (Vite dev server on port
  **5173**), `npm run build` (runs `tsc -b` then `vite build`), `npm run lint`.
- The `xlsx` (SheetJS) dependency is installed from the official SheetJS CDN
  tarball (`https://cdn.sheetjs.com/...`) rather than the npm registry, because
  the registry build carries known security advisories. This means `npm install`
  needs network access to `cdn.sheetjs.com`. If that host is unreachable in a
  future environment, pin a registry version (`xlsx@^0.18.5`) as a fallback.
- `@types/node` is required for `vite.config.ts` to type-check (it uses
  `node:path` / `__dirname`); it is already in `devDependencies`.
- This is a browser-based desktop-style app (not yet an Electron/Tauri native
  window). To demo, run `npm run dev` and open `http://localhost:5173/`.
- The spreadsheet parser (`src/modules/keyword-research/lib/parseSpreadsheet.ts`)
  is intentionally deterministic and reads fixed columns by position
  (A=Keyword, B=Search Volume with `<25`→0, C=ignored, D=Competition) and skips
  row 1 as a header. The keyword grouping thresholds in `groupKeywords.ts` are
  deliberate **placeholders** for v0.1 — change only that file when the real
  business rules are defined.
