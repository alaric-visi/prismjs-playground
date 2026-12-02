export interface LanguagePreset {
  id: string;
  label: string;
  prismGrammar?: string;
  sample: string;
}

export const LANGUAGES: LanguagePreset[] = [
  {
    id: 'typescript',
    label: 'TypeScript',
    prismGrammar: 'typescript',
    sample: `interface LineItem {
  name: string;
  price: number;
  quantity: number;
}

export function calculateInvoice(items: LineItem[], taxRate = 0.08) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = +(subtotal * taxRate).toFixed(2);
  return { subtotal, tax, total: +(subtotal + tax).toFixed(2) };
}

const invoice = calculateInvoice([
  { name: 'TypeScript Handbook', price: 29.99, quantity: 1 },
  { name: 'Mechanical Keyboard', price: 89.0, quantity: 1 },
]);
console.table(invoice);`,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    sample: `async function fetchWithRetry(url, attempts = 3) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      return await res.json();
    } catch (err) {
      if (i === attempts - 1) throw err;
      await new Promise((r) => setTimeout(r, 250 * 2 ** i));
    }
  }
}`,
  },
  {
    id: 'tsx',
    label: 'TSX / React',
    prismGrammar: 'tsx',
    sample: `import React, { useState } from 'react';

export function Counter({ initial = 0 }: { initial?: number }) {
  const [count, setCount] = useState(initial);
  return (
    <button
      type="button"
      onClick={() => setCount((c) => c + 1)}
      className="px-4 py-2 border font-mono text-xs uppercase"
    >
      Count: {count}
    </button>
  );
}`,
  },
  {
    id: 'css',
    label: 'CSS',
    sample: `.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
  padding: 1.5rem;
}

.bento-card {
  border: 1px solid oklch(0.85 0.01 250 / 0.25);
  background: oklch(0.14 0.01 250);
  transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.bento-card:hover {
  transform: translateY(-2px);
}`,
  },
  {
    id: 'markup',
    label: 'HTML',
    sample: `<article class="snippet-card" data-theme="okaidia">
  <header class="snippet-header">
    <h2>Prism.js Live Workbench</h2>
    <button type="button" aria-label="Copy snippet">Copy</button>
  </header>
  <pre class="line-numbers"><code class="language-js">console.log('ready');</code></pre>
</article>`,
  },
  {
    id: 'python',
    label: 'Python',
    prismGrammar: 'python',
    sample: `from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: float
    y: float

    def distance(self, other: "Point") -> float:
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5

p1, p2 = Point(0.0, 0.0), Point(3.0, 4.0)
print(f"Distance: {p1.distance(p2):.2f}")`,
  },
  {
    id: 'rust',
    label: 'Rust',
    prismGrammar: 'rust',
    sample: `fn fibonacci(n: u32) -> u64 {
    let (mut a, mut b) = (0u64, 1u64);
    for _ in 0..n {
        let next = a + b;
        a = b;
        b = next;
    }
    a
}

fn main() {
    println!("fib(20) = {}", fibonacci(20));
}`,
  },
  {
    id: 'go',
    label: 'Go',
    prismGrammar: 'go',
    sample: `package main

import (
    "fmt"
    "net/http"
)

func main() {
    http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        fmt.Fprint(w, \`{"ok":true}\`)
    })
    http.ListenAndServe(":8080", nil)
}`,
  },
  {
    id: 'sql',
    label: 'SQL',
    prismGrammar: 'sql',
    sample: `SELECT
  origin,
  ROUND(AVG(lcp_p75)::numeric, 1) AS avg_lcp_ms,
  COUNT(*) AS samples
FROM crux_weekly_snapshots
WHERE recorded_at >= NOW() - INTERVAL '90 days'
GROUP BY origin
HAVING COUNT(*) >= 10
ORDER BY avg_lcp_ms ASC
LIMIT 25;`,
  },
  {
    id: 'json',
    label: 'JSON',
    prismGrammar: 'json',
    sample: `{
  "name": "prism-studio",
  "version": "2.0.0",
  "plugins": ["line-numbers", "line-highlight"],
  "theme": {
    "id": "okaidia",
    "mode": "dark"
  }
}`,
  },
  {
    id: 'bash',
    label: 'Bash',
    prismGrammar: 'bash',
    sample: `#!/usr/bin/env bash
set -euo pipefail

npm run build
echo "Build verified — ready to deploy."`,
  },
  {
    id: 'glsl',
    label: 'GLSL',
    prismGrammar: 'glsl',
    sample: `precision highp float;
uniform vec2 uResolution;
uniform float uTime;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  float r = length(uv);
  float wave = 0.5 + 0.5 * cos(r * 16.0 - uTime * 2.4);
  gl_FragColor = vec4(vec3(wave * 0.25, wave * 0.72, wave), 1.0);
}`,
  },
];
