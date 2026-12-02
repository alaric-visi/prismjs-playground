import React, { useState, useMemo, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { THEMES } from '../data/themes';
import { LANGUAGES } from '../data/languages';
import {
  parseHighlightLines,
  buildEmbedSnippet,
  buildStandaloneHtml,
} from '../utils/prismExport';

export const PrismStudioApp: React.FC = () => {
  const [themeId, setThemeId] = useState<string>('okaidia');
  const [languageId, setLanguageId] = useState<string>('typescript');
  const [code, setCode] = useState<string>(LANGUAGES[0].sample);
  const [layoutMode, setLayoutMode] = useState<'split' | 'preview'>('split');

  const [showLineNumbers, setShowLineNumbers] = useState<boolean>(true);
  const [startLine, setStartLine] = useState<number>(1);
  const [highlightSpec, setHighlightSpec] = useState<string>('7-10');
  const [wrapLines, setWrapLines] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<number>(13);

  const [showEmbedModal, setShowEmbedModal] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === themeId) || THEMES[0],
    [themeId]
  );
  const activeLanguage = useMemo(
    () => LANGUAGES.find((l) => l.id === languageId) || LANGUAGES[0],
    [languageId]
  );
  const highlightedLines = useMemo(() => parseHighlightLines(highlightSpec), [highlightSpec]);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2000);
  };

  const handleLanguageChange = (nextLangId: string) => {
    const prevPreset = LANGUAGES.find((l) => l.id === languageId);
    const nextPreset = LANGUAGES.find((l) => l.id === nextLangId);
    setLanguageId(nextLangId);
    // Replace code only if user hasn't customized the current preset or input is empty
    if (nextPreset && (!code.trim() || code === prevPreset?.sample)) {
      setCode(nextPreset.sample);
    }
  };

  const handleTabKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Tab') return;
    e.preventDefault();
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const updated = code.slice(0, start) + '  ' + code.slice(end);
    setCode(updated);
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
      }
    });
  };

  const embedSnippet = useMemo(
    () =>
      buildEmbedSnippet({
        theme: activeTheme,
        language: activeLanguage,
        showLineNumbers,
        startLine,
        highlightSpec,
        code,
      }),
    [activeTheme, activeLanguage, showLineNumbers, startLine, highlightSpec, code]
  );

  const downloadStandaloneHtml = () => {
    const html = buildStandaloneHtml(activeTheme, fontSize, embedSnippet);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prism-${activeLanguage.id}-${activeTheme.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Standalone HTML downloaded');
  };

  const lineCount = code.split('\n').length;
  const charCount = code.length;
  const darkThemes = THEMES.filter((t) => t.mode === 'dark');
  const lightThemes = THEMES.filter((t) => t.mode === 'light');

  return (
    <div className="w-full min-w-0 max-w-full mt-0 animate-fade-in text-left font-sans">
      {/* Header Description & Layout Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-sm leading-relaxed max-w-2xl">
          Interactive Prism.js syntax highlighting workbench. Paste or edit code across 12 languages, preview 14
          official themes with line numbers and line highlighting, and export ready-to-paste CDN embeds.
        </p>

        <div className="inline-flex border border-primary/25 dark:border-on-primary/25 self-start md:self-auto shrink-0">
          {(
            [
              { id: 'split', label: 'Split Workbench' },
              { id: 'preview', label: 'Preview Only' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setLayoutMode(m.id)}
              className={`px-3 py-1.5 font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                layoutMode === m.id
                  ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'text-primary dark:text-on-primary hover:bg-primary/5 dark:hover:bg-on-primary/5'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="border border-primary/25 dark:border-on-primary/25 bg-background dark:bg-neutral-950 p-4 mb-6 flex flex-col gap-4">
        {/* Theme Swatch Selector */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">
              Theme ({activeTheme.name} · {activeTheme.mode})
            </span>
            {notice && (
              <span className="font-label-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {notice}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {darkThemes.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                  themeId === t.id
                    ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                    : 'border-primary/20 dark:border-on-primary/20 text-secondary hover:border-primary dark:hover:border-on-primary hover:text-primary dark:hover:text-on-primary'
                }`}
              >
                <span
                  className="inline-block w-2.5 h-2.5 border border-black/30 shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.bg} 55%, ${t.accent} 55%)` }}
                />
                {t.name}
              </button>
            ))}
            <span className="w-px bg-primary/20 dark:bg-on-primary/20 mx-1 self-stretch hidden sm:inline-block" />
            {lightThemes.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                  themeId === t.id
                    ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                    : 'border-primary/20 dark:border-on-primary/20 text-secondary hover:border-primary dark:hover:border-on-primary hover:text-primary dark:hover:text-on-primary'
                }`}
              >
                <span
                  className="inline-block w-2.5 h-2.5 border border-black/30 shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.bg} 55%, ${t.accent} 55%)` }}
                />
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Language, Plugin & Typography Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-primary/10 dark:border-on-primary/10">
          <div className="flex flex-wrap items-center gap-4">
            {/* Language */}
            <label className="flex items-center gap-2">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Lang</span>
              <select
                value={languageId}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-transparent border border-primary/25 dark:border-on-primary/25 px-2.5 py-1 font-label-mono text-[11px] text-primary dark:text-on-primary outline-none cursor-pointer dark:[color-scheme:dark]"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>

            {/* Line Numbers + Start Line */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowLineNumbers((v) => !v)}
                className={`px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                  showLineNumbers
                    ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                    : 'border-primary/20 dark:border-on-primary/20 text-secondary'
                }`}
              >
                Line Numbers
              </button>
              {showLineNumbers && (
                <label className="flex items-center gap-1.5">
                  <span className="font-label-mono text-[10px] uppercase tracking-wider text-secondary">Start</span>
                  <input
                    type="number"
                    min={1}
                    max={9999}
                    value={startLine}
                    onChange={(e) => setStartLine(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="w-14 bg-transparent border border-primary/20 dark:border-on-primary/20 px-2 py-1 font-mono text-[11px] text-primary dark:text-on-primary outline-none tabular-nums"
                  />
                </label>
              )}
            </div>

            {/* Highlight Lines */}
            <label className="flex items-center gap-2">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Highlight</span>
              <input
                type="text"
                value={highlightSpec}
                onChange={(e) => setHighlightSpec(e.target.value)}
                placeholder="e.g. 2, 5-7"
                className="w-28 bg-transparent border border-primary/20 dark:border-on-primary/20 focus:border-primary dark:focus:border-on-primary px-2 py-1 font-mono text-[11px] text-primary dark:text-on-primary outline-none"
              />
            </label>

            {/* Word Wrap */}
            <button
              type="button"
              onClick={() => setWrapLines((v) => !v)}
              className={`px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                wrapLines
                  ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'border-primary/20 dark:border-on-primary/20 text-secondary'
              }`}
            >
              Wrap
            </button>

            {/* Font Size */}
            <div className="flex items-center gap-1">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mr-1">Size</span>
              {[12, 13, 14, 16].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`px-1.5 py-0.5 border font-label-mono text-[10px] tabular-nums cursor-pointer transition-colors ${
                    fontSize === sz
                      ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                      : 'border-primary/20 dark:border-on-primary/20 text-secondary'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Export Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowEmbedModal((v) => !v)}
              className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary cursor-pointer transition-colors"
            >
              {showEmbedModal ? 'Hide CDN Embed' : 'CDN Embed'}
            </button>
            <button
              type="button"
              onClick={downloadStandaloneHtml}
              className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary cursor-pointer transition-colors"
            >
              Export HTML
            </button>
          </div>
        </div>
      </div>

      {/* Optional CDN Embed Drawer */}
      {showEmbedModal && (
        <div className="border border-primary/25 dark:border-on-primary/25 bg-neutral-950 text-neutral-200 p-4 mb-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-neutral-400">
              Ready-to-Paste Prism.js CDN Embed ({activeTheme.name} · {activeLanguage.label})
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(embedSnippet);
                flash('CDN embed copied');
              }}
              className="px-3 py-1 border border-neutral-600 hover:border-white font-label-mono text-[10px] uppercase tracking-wider text-white cursor-pointer transition-colors"
            >
              Copy Embed
            </button>
          </div>
          <pre className="font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words overflow-x-hidden max-h-60 overflow-y-auto text-neutral-300 m-0">
            {embedSnippet}
          </pre>
        </div>
      )}

      {/* Split Workbench or Preview-Only */}
      <div
        className={`grid gap-5 pb-12 min-w-0 ${
          layoutMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {layoutMode === 'split' && (
          <div className="border border-primary/20 dark:border-on-primary/20 bg-background dark:bg-neutral-950 flex flex-col min-w-0">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-primary/15 dark:border-on-primary/15">
              <div className="flex items-center gap-3">
                <span className="font-label-mono text-[10px] font-bold uppercase tracking-widest text-primary dark:text-on-primary">
                  Input
                </span>
                <span className="font-label-mono text-[10px] text-secondary tabular-nums">
                  {lineCount} lines · {charCount} chars
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCode(activeLanguage.sample);
                    flash('Sample restored');
                  }}
                  className="font-label-mono text-[10px] uppercase tracking-wider text-secondary hover:text-primary dark:hover:text-on-primary cursor-pointer"
                >
                  Reset Sample
                </button>
                <button
                  type="button"
                  onClick={() => setCode('')}
                  className="font-label-mono text-[10px] uppercase tracking-wider text-secondary hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleTabKey}
              spellCheck={false}
              placeholder="Paste or type your code here..."
              aria-label="Source code editor"
              className="w-full flex-1 min-h-[380px] p-4 bg-transparent text-primary dark:text-on-primary font-mono leading-relaxed outline-none resize-y"
              style={{ fontSize: `${fontSize}px`, tabSize: 2 }}
            />
          </div>
        )}

        {/* Live Highlighted Preview */}
        <div className="border border-primary/20 dark:border-on-primary/20 flex flex-col min-w-0 overflow-hidden">
          <div
            className="flex items-center justify-between px-4 py-2.5 border-b border-black/15"
            style={{
              backgroundColor: activeTheme.bg,
              color: activeTheme.mode === 'dark' ? '#e5e7eb' : '#1f2937',
            }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block w-2 h-2"
                style={{ backgroundColor: activeTheme.accent }}
              />
              <span className="font-label-mono text-[10px] font-bold uppercase tracking-widest">
                {activeLanguage.label}
              </span>
              <span className="font-label-mono text-[10px] uppercase tracking-wider opacity-65">
                {activeTheme.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(code);
                flash('Code copied');
              }}
              className="px-2.5 py-1 border border-current/30 hover:border-current font-label-mono text-[10px] uppercase tracking-wider cursor-pointer transition-opacity opacity-80 hover:opacity-100"
            >
              Copy Code
            </button>
          </div>

          <div
            className={`flex-1 min-h-[380px] overflow-y-auto ${wrapLines ? 'overflow-x-hidden' : 'overflow-x-auto'}`}
            style={{ backgroundColor: activeTheme.bg }}
          >
            <SyntaxHighlighter
              language={activeLanguage.id}
              style={activeTheme.style}
              showLineNumbers={showLineNumbers}
              startingLineNumber={startLine}
              wrapLines={true}
              wrapLongLines={wrapLines}
              codeTagProps={{
                style: {
                  fontSize: `${fontSize}px`,
                  lineHeight: 1.65,
                  ...(wrapLines
                    ? {
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        overflowWrap: 'anywhere',
                      }
                    : {
                        whiteSpace: 'pre',
                      }),
                },
              }}
              lineProps={(lineNumber) => {
                const isHighlighted = highlightedLines.has(lineNumber);
                return {
                  style: {
                    display: 'block',
                    whiteSpace: wrapLines ? 'pre-wrap' : 'pre',
                    wordBreak: wrapLines ? 'break-word' : 'normal',
                    overflowWrap: wrapLines ? 'anywhere' : 'normal',
                    backgroundColor: isHighlighted
                      ? activeTheme.mode === 'dark'
                        ? 'rgba(255, 255, 255, 0.10)'
                        : 'rgba(0, 0, 0, 0.07)'
                      : undefined,
                    borderLeft: isHighlighted
                      ? `3px solid ${activeTheme.accent}`
                      : '3px solid transparent',
                    paddingLeft: '0.75rem',
                    marginLeft: '-0.75rem',
                  },
                };
              }}
              customStyle={{
                margin: 0,
                padding: '1rem',
                fontSize: `${fontSize}px`,
                lineHeight: 1.65,
                background: activeTheme.bg,
                minHeight: '380px',
                whiteSpace: wrapLines ? 'pre-wrap' : 'pre',
                wordBreak: wrapLines ? 'break-word' : 'normal',
                overflowWrap: wrapLines ? 'anywhere' : 'normal',
                overflowX: wrapLines ? 'hidden' : 'auto',
              }}
              lineNumberStyle={{
                minWidth: '2.5em',
                paddingRight: '1em',
                opacity: 0.45,
                userSelect: 'none',
              }}
            >
              {code || ' '}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
    </div>
  );
};
