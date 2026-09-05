# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

The **public marketing website for TES** (温度与位移测量工作台), built with React 19 + Vite 7. It is **not** the TES desktop application itself — the desktop app is a separate Rust/GPUI project. Keep this repository limited to public-facing marketing copy and assets; do not add internal source architecture or implementation documentation.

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

Single-page marketing site, no router, no external state, no API calls. All content is hard-coded in source.

**Entry & shell**
- `index.html` — sets `lang="zh-CN"`, theme-color, loads Google Fonts (Inter + DM Mono) via `src/styles.css` import
- `src/main.jsx` — React 19 `createRoot` with `StrictMode`
- `src/App.jsx` — the entire page; holds theme state, command-panel state, global keybindings (`Cmd/Ctrl+K` opens, `Esc` closes), and composes every section in order
- `src/styles.css` — CSS variables on `:root` + `:root[data-theme="dark"]` drive the light/dark palette. Includes three responsive breakpoints (1050 / 850 / 560) and a `prefers-reduced-motion` block.

**Components**
- `src/components/Header.jsx` — sticky top nav. Also exports the `Arrow` (↗) helper used in several CTAs across `App.jsx`.
- `src/components/CommandPanel.jsx` — modal command palette (currently static suggestions, no real command execution).

**Section structure (all in `App.jsx`)**
Anchored sections: `#top` (hero) → `#product` → `#features` → `#workflow` → `#engineering` → `#about`. In-page navigation uses `<a href="#…">` and `html { scroll-behavior: smooth }`.

**The "product tour" is the only interactive feature.** `ProductExplorer` (in `App.jsx`) holds `useState("collect")` and swaps between five mocked page screenshots (`collect` / `analysis` / `model` / `com` / `log`) driven by the `showcaseData` object. Internal helpers — `WindowChrome` (window chrome + activity bar + sidebar mock), `DemoContent` (per-page fake UI), `Chart` (inline SVG line chart) — render the visual mock for the selected page. There is **no real data flow**; this is purely decorative.

**Theming**
`App` owns a `dark` boolean and writes `document.documentElement.dataset.theme` to swap the CSS palette. State lives in React only — there is no `localStorage`, so the theme resets on reload.

**Assets**
`assets/icon.png`, `assets/collect-light.png`, `assets/analysis-dark.png` are imported as ES modules (e.g. `import icon from "../assets/icon.png"`), so Vite fingerprints them and rewrites paths at build time.

## Conventions

- Language is Simplified Chinese throughout copy, comments, and identifiers (kicker labels like `数据采集`, section names like `engineering-head`). Keep new copy consistent.
- The single accent color (lime `#d7ff35`) and `--ink` / `--muted` / `--line` tokens drive most styling — prefer extending the CSS variables over introducing new colors.
- `WindowChrome` / `DemoContent` / `Chart` are local to `App.jsx` on purpose; do not move them into `src/components/` unless the file grows meaningfully.
- When updating feature copy, terminology, or numbers (page count, FPS, crate count, version, etc.), cross-check against the private TES application repository without copying internal source architecture into this public repository.
