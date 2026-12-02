import type { CSSProperties } from 'react';
import {
  okaidia,
  vscDarkPlus,
  oneDark,
  dracula,
  nord,
  tomorrow,
  nightOwl,
  synthwave84,
  atomDark,
  prism,
  oneLight,
  ghcolors,
  solarizedlight,
  coldarkCold,
} from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface ThemeDef {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  bg: string;
  accent: string;
  style: Record<string, CSSProperties>;
  cdnCss: string;
}

export const PRISM_CDN_VERSION = '1.30.0';
export const PRISM_THEMES_CDN = '1.9.0';

export const THEMES: ThemeDef[] = [
  {
    id: 'okaidia',
    name: 'Okaidia',
    mode: 'dark',
    bg: '#272822',
    accent: '#a6e22e',
    style: okaidia,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism-okaidia.min.css`,
  },
  {
    id: 'vscDarkPlus',
    name: 'VS Code Dark+',
    mode: 'dark',
    bg: '#1e1e1e',
    accent: '#569cd6',
    style: vscDarkPlus,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-vsc-dark-plus.min.css`,
  },
  {
    id: 'oneDark',
    name: 'One Dark',
    mode: 'dark',
    bg: '#282c34',
    accent: '#c678dd',
    style: oneDark,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-one-dark.min.css`,
  },
  {
    id: 'dracula',
    name: 'Dracula',
    mode: 'dark',
    bg: '#282a36',
    accent: '#ff79c6',
    style: dracula,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-dracula.min.css`,
  },
  {
    id: 'nord',
    name: 'Nord',
    mode: 'dark',
    bg: '#2e3440',
    accent: '#88c0d0',
    style: nord,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-nord.min.css`,
  },
  {
    id: 'tomorrow',
    name: 'Tomorrow Night',
    mode: 'dark',
    bg: '#2d2d2d',
    accent: '#f99157',
    style: tomorrow,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism-tomorrow.min.css`,
  },
  {
    id: 'nightOwl',
    name: 'Night Owl',
    mode: 'dark',
    bg: '#011627',
    accent: '#7fdbca',
    style: nightOwl,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-night-owl.min.css`,
  },
  {
    id: 'synthwave84',
    name: "Synthwave '84",
    mode: 'dark',
    bg: '#262335',
    accent: '#ff7edb',
    style: synthwave84,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-synthwave84.min.css`,
  },
  {
    id: 'atomDark',
    name: 'Atom Dark',
    mode: 'dark',
    bg: '#1d1f21',
    accent: '#96cbfe',
    style: atomDark,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-atom-dark.min.css`,
  },
  {
    id: 'prism',
    name: 'Prism Default',
    mode: 'light',
    bg: '#f5f2f0',
    accent: '#0077aa',
    style: prism,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism.min.css`,
  },
  {
    id: 'oneLight',
    name: 'One Light',
    mode: 'light',
    bg: '#fafafa',
    accent: '#a626a4',
    style: oneLight,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-one-light.min.css`,
  },
  {
    id: 'ghcolors',
    name: 'GitHub Light',
    mode: 'light',
    bg: '#ffffff',
    accent: '#d73a49',
    style: ghcolors,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-ghcolors.min.css`,
  },
  {
    id: 'solarizedlight',
    name: 'Solarized Light',
    mode: 'light',
    bg: '#fdf6e3',
    accent: '#268bd2',
    style: solarizedlight,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism-solarizedlight.min.css`,
  },
  {
    id: 'coldarkCold',
    name: 'Coldark Cold',
    mode: 'light',
    bg: '#e3eaf2',
    accent: '#116b00',
    style: coldarkCold,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-coldark-cold.min.css`,
  },
];
