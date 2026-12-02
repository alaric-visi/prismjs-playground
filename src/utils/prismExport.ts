import { PRISM_CDN_VERSION, type ThemeDef } from '../data/themes';
import type { LanguagePreset } from '../data/languages';

export function parseHighlightLines(spec: string): Set<number> {
  const result = new Set<number>();
  for (const part of spec.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes('-')) {
      const [startStr, endStr] = trimmed.split('-');
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);
      if (Number.isFinite(start) && Number.isFinite(end) && start > 0 && end >= start) {
        for (let i = start; i <= Math.min(end, start + 500); i++) result.add(i);
      }
    } else {
      const n = parseInt(trimmed, 10);
      if (Number.isFinite(n) && n > 0) result.add(n);
    }
  }
  return result;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export interface EmbedOptions {
  theme: ThemeDef;
  language: LanguagePreset;
  showLineNumbers: boolean;
  startLine: number;
  highlightSpec: string;
  code: string;
}

export function buildEmbedSnippet({
  theme,
  language,
  showLineNumbers,
  startLine,
  highlightSpec,
  code,
}: EmbedOptions): string {
  const cssLinks = [
    `<link rel="stylesheet" href="${theme.cdnCss}" />`,
    ...(showLineNumbers
      ? [
          `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-numbers/prism-line-numbers.min.css" />`,
        ]
      : []),
    ...(highlightSpec.trim()
      ? [
          `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-highlight/prism-line-highlight.min.css" />`,
        ]
      : []),
  ];

  const jsScripts = [
    `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/prism.min.js"></script>`,
    ...(language.prismGrammar
      ? [
          `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/components/prism-${language.prismGrammar}.min.js"></script>`,
        ]
      : []),
    ...(showLineNumbers
      ? [
          `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-numbers/prism-line-numbers.min.js"></script>`,
        ]
      : []),
    ...(highlightSpec.trim()
      ? [
          `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-highlight/prism-line-highlight.min.js"></script>`,
        ]
      : []),
  ];

  const preAttrs = [
    showLineNumbers ? 'class="line-numbers"' : '',
    showLineNumbers && startLine !== 1 ? `data-start="${startLine}"` : '',
    highlightSpec.trim() ? `data-line="${escapeHtml(highlightSpec.trim())}"` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return [
    '<!-- Prism.js Styles -->',
    ...cssLinks,
    '',
    `<pre${preAttrs ? ' ' + preAttrs : ''}><code class="language-${language.id}">${escapeHtml(code)}</code></pre>`,
    '',
    '<!-- Prism.js Scripts -->',
    ...jsScripts,
  ].join('\n');
}

export function buildStandaloneHtml(theme: ThemeDef, fontSize: number, embedSnippet: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Prism.js Snippet — ${theme.name}</title>
  <style>
    body { margin: 0; padding: 2rem; background: ${theme.bg}; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    pre { max-width: 960px; margin: 0 auto; font-size: ${fontSize}px !important; }
  </style>
</head>
<body>
${embedSnippet}
</body>
</html>`;
}
