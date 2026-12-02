# Prism.js Playground

A self-contained TypeScript + React + Vite + Tailwind CSS workbench for previewing Prism.js syntax highlighting across 12 languages and 14 official themes, with line numbers, line highlighting, word wrap, CDN embed generation, and standalone HTML export.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run typecheck` — Run strict TypeScript type-checking (`tsc -b --noEmit`)
- `npm run build` — Type-check and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Project Structure

```text
prismjs-playground/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                    # Full-width layout & dark/light mode toggle
    ├── main.tsx                   # React entry point
    ├── index.css                  # Tailwind directives & base styles
    ├── components/
    │   └── PrismStudioApp.tsx     # Interactive workbench UI
    ├── data/
    │   ├── languages.ts           # 12 language presets + code samples
    │   └── themes.ts              # 14 official Prism themes (9 dark, 5 light)
    └── utils/
        └── prismExport.ts         # Line-range parser, CDN embed & HTML export helpers
```
