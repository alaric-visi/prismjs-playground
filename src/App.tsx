import { useEffect, useState } from 'react';
import { PrismStudioApp } from './components/PrismStudioApp';

const THEME_STORAGE_KEY = 'prism-playground-theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-surface-container-lowest text-primary dark:bg-primary dark:text-on-primary transition-colors duration-300">
      <header className="w-full border-b border-primary/15 dark:border-on-primary/15">
        <div className="w-full px-6 md:px-10 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-base md:text-lg font-semibold tracking-tight text-primary dark:text-on-primary">
              Prism.js Playground
            </h1>
            <p className="text-xs text-secondary dark:text-secondary-fixed/75 truncate">
              Interactive syntax highlighting workbench, live theme previewer &amp; CDN embed generator.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-widest text-primary dark:text-on-primary cursor-pointer transition-colors shrink-0"
          >
            {isDark ? 'Light / Mode' : 'Dark / Mode'}
          </button>
        </div>
      </header>

      <main className="flex-1 w-full px-6 md:px-10 py-6">
        <PrismStudioApp />
      </main>

      <footer className="w-full border-t border-primary/15 dark:border-on-primary/15">
        <div className="w-full px-6 md:px-10 py-4 text-center text-xs text-secondary dark:text-secondary-fixed/75">
          Made by{' '}
          <a
            href="https://mikehiggins.me.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary dark:text-on-primary underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            Mike Higgins
          </a>
        </div>
      </footer>
    </div>
  );
}
