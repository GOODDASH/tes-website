# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

The **public marketing website for TES** (温度与位移测量工作台), built with React and Vite. Keep this repository limited to public-facing marketing copy and assets.

## Commands

There are no tests, linters, or formatters configured. The only scripts are:

```bash
npm install      # one-time
npm run dev      # local dev server (Vite)
npm run build    # production build → dist/
npm run preview  # serve the built dist/
```

Build output is `dist/` (gitignored). Deployment is GitHub Pages — `vite.config.js` sets `base: './'` for relative asset paths, and `.nojekyll` opts out of Jekyll processing.

## Architecture

Vite builds the landing page and three feature detail pages from four HTML entries. Content is defined in source.

**Entry & shell**
- `index.html` — sets `lang="zh-CN"`, theme-color, loads Google Fonts (Inter + DM Mono) via `src/styles.css` import
- `src/main.jsx` — React 19 `createRoot` with `StrictMode`
- `src/App.jsx` — landing page sections and the interactive product tour
- `src/detail.jsx` — shared entry for `collect/`, `analysis/`, and `model/`; uses the page key from each HTML entry and the metadata in `src/detailPages.js`
- `src/styles.css` — CSS variables on `:root` drive the light palette. Includes three responsive breakpoints (1050 / 850 / 560) and a `prefers-reduced-motion` block.

**Components**
- `src/components/Header.jsx` — sticky navigation with a collapsible mobile menu, plus the shared `Arrow` and `ContactLink` components.

**Section structure (all in `App.jsx`)**
Anchored sections in visual order are `#top` (hero), `#product`, `#workflow`, `#features`, and `#about`. In-page navigation uses `<a href="#…">`.

`ProductExplorer` uses `showcaseData` for the five tabs and their screenshots. `ScreenshotFrame` shows a loading placeholder, and clicking the screenshot opens a larger preview.

**Assets**
`assets/icon.png`, `assets/collect-light.png`, `assets/analysis-light.png` are imported as ES modules (e.g. `import icon from "../assets/icon.png"`), so Vite fingerprints them and rewrites paths at build time.

## Conventions

- Language is Simplified Chinese throughout copy, comments, and identifiers (kicker labels like `数据采集`, section names like `engineering-head`). Keep new copy consistent.
- The `--accent`, `--ink`, `--muted`, and `--line` tokens drive most styling.
- When updating feature copy, terminology, or numbers (page count, FPS, crate count, version, etc.), cross-check against the private TES application repository without copying internal source architecture into this public repository.
