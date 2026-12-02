# Prism.js Playground

Interactive Prism.js syntax highlighting workbench with 12 languages, 14 official themes, line numbers, line highlighting, CDN embed generation, and standalone HTML export.

![Prism.js Playground screenshot](docs/screenshot.png)

## Features

- **12 Language Presets**: TypeScript, JavaScript, TSX / React, CSS, HTML (`markup`), Python, Rust, Go, SQL, JSON, Bash, and GLSL—each with a realistic code sample.
- **14 Official Prism Themes**: 9 dark themes and 5 light themes with dual-tone color swatches (`bg` + `accent`).
- **Live Formatting Controls**: Toggle line numbers with a custom starting line (`1–9999`), highlight arbitrary lines and ranges (e.g. `2, 5-7, 12`), toggle soft word wrap, adjust font size (`12`, `13`, `14`, `16` px), and switch between **Split Workbench** and **Preview Only** layouts.
- **Ready-to-Paste CDN Embeds**: Generates minimal jsDelivr `<link>`, `<pre><code>`, and `<script>` blocks scoped strictly to the active theme, language grammar, and enabled plugins.
- **Standalone HTML Export**: Downloads a self-contained `.html` document (`prism-<lang>-<theme>.html`) styled to match the selected theme background and font size.
- **Dark / Light UI Chrome**: Independent workbench UI theme toggle persisted via `localStorage` without flash of unstyled content (FOUC).

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 19 + TypeScript 5.9 (strict project references via `tsc -b`) |
| Build Tool | Vite 6 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS 3.4 (`darkMode: 'class'`), PostCSS, Autoprefixer |
| Syntax Highlighting | `react-syntax-highlighter` 16 (Prism / Refractor AST renderer) |
| Typography | Inter (UI) & JetBrains Mono (editor, labels, and code preview) |

## Architecture & Technical Details

### 1. Syntax Highlighting Pipeline (`src/components/PrismStudioApp.tsx`)
- Uses the `Prism` build from `react-syntax-highlighter` to tokenize source code into React elements on the client with zero runtime CDN fetches during editing.
- Active theme, language preset, parsed highlight set, and generated CDN embed snippet are memoized via `useMemo` to avoid redundant recomputation across re-renders.
- Line highlighting is applied per line through `lineProps(lineNumber)`, rendering a `3px` left accent border (`activeTheme.accent`) and a mode-aware translucent row tint (`rgba(255, 255, 255, 0.10)` on dark themes, `rgba(0, 0, 0, 0.07)` on light themes).
- Soft wrapping coordinates `wrapLongLines`, `whiteSpace: 'pre-wrap'`, `wordBreak: 'break-word'`, and `overflowWrap: 'anywhere'` across the container, `<pre>`, `<code>`, and line wrapper nodes.

### 2. Editor Ergonomics
- **Tab Indentation**: `handleTabKey` intercepts `Tab` inside the controlled `<textarea>`, splices two spaces at the selection range, and restores caret coordinates on the next frame via `requestAnimationFrame`.
- **Non-Destructive Preset Switching**: Switching languages only swaps in the new language's sample snippet if the editor is empty or still matches the previous preset verbatim, preserving custom user code.

### 3. Line-Range Parser (`src/utils/prismExport.ts`)
- `parseHighlightLines(spec)` parses comma-delimited single lines and inclusive `start-end` ranges into a `Set<number>`.
- Validates finite positive integers and caps each range expansion to `500` lines (`Math.min(end, start + 500)`) to prevent pathological input from blocking the main thread.

### 4. CDN Embed & Standalone HTML Generation (`src/utils/prismExport.ts`)
- Pins jsDelivr assets to `prismjs@1.30.0` (core, core themes, grammars, and plugins) and `prism-themes@1.9.0` (community/official extended themes).
- **Minimal Script Resolution**: Emits a separate `components/prism-<grammar>.min.js` script only for languages that declare `prismGrammar` (languages bundled in Prism core—JavaScript, CSS, and HTML—require no extra grammar script).
- **Conditional Plugin Injection**: Includes `line-numbers` and `line-highlight` CSS/JS pairs and their corresponding `<pre>` attributes (`class="line-numbers"`, `data-start`, `data-line`) only when enabled.
- **Safe Escaping**: Escapes `&`, `<`, `>`, and `"` via `escapeHtml` before embedding code or `data-line` attributes into HTML output.
- **Client-Side Download**: `downloadStandaloneHtml` creates a UTF-8 `Blob`, triggers a download via a temporary object URL, and immediately revokes it with `URL.revokeObjectURL`.

### 5. FOUC-Free Theme Persistence (`index.html` & `src/App.tsx`)
- An inline blocking `<script>` in `index.html` reads `localStorage.getItem('prism-playground-theme')` before first paint and sets or removes the `dark` class on `<html>` (defaulting to dark mode).
- `App.tsx` initializes React state from `document.documentElement.classList.contains('dark')` and keeps the DOM class and `localStorage` in sync on toggle.

## Supported Themes

| Mode | Themes |
| --- | --- |
| **Dark (9)** | Okaidia, VS Code Dark+, One Dark, Dracula, Nord, Tomorrow Night, Night Owl, Synthwave '84, Atom Dark |
| **Light (5)** | Prism Default, One Light, GitHub Light, Solarized Light, Coldark Cold |

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR (`http://localhost:5173`) |
| `npm run typecheck` | Run strict TypeScript project-reference type-checking (`tsc -b --noEmit`) |
| `npm run build` | Type-check (`tsc -b`) and build the production bundle into `dist/` |
| `npm run preview` | Serve the built `dist/` bundle locally (`http://localhost:4173`) |

## Project Structure

```text
prismjs-playground/
├── docs/
│   └── screenshot.png             # Application screenshot for README
├── index.html                     # Entry HTML, Google Fonts & pre-paint theme script
├── package.json
├── postcss.config.js
├── tailwind.config.js             # Custom monochrome tokens, fonts & animations
├── tsconfig.json                  # Project references root (app + node)
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx                    # Shell layout, dark/light toggle & footer
    ├── main.tsx                   # React 19 root mount
    ├── index.css                  # Tailwind directives & base styles
    ├── components/
    │   └── PrismStudioApp.tsx     # Interactive workbench UI & live Prism preview
    ├── data/
    │   ├── languages.ts           # 12 language presets, grammar IDs & code samples
    │   └── themes.ts              # 14 theme definitions, swatches & CDN stylesheet URLs
    └── utils/
        └── prismExport.ts         # Line-range parser, HTML escaper & CDN/HTML builders
```

## License

See [LICENSE](LICENSE) for details.
