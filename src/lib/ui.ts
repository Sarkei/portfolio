import { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';
const KEY = 'portfolio.theme';

/**
 * Das aktive Design, damit Bilder und Vorschauen passend gewählt werden können.
 * Der Umschalter sitzt in App; alles darunter liest nur.
 */
export const ThemaKontext = createContext<Theme>('light');

export function useThema(): Theme {
  return useContext(ThemaKontext);
}

function preferred(): Theme {
  const stored = localStorage.getItem(KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => preferred());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(KEY, theme);
  }, [theme]);

  return {
    theme,
    toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
  };
}

/**
 * Blendet `.reveal`-Elemente ein, sobald sie ins Bild kommen.
 *
 * Der Beobachter wird nur bei einem Wechsel von `key` (Route) neu aufgesetzt,
 * nicht nach jedem Render. Nach 700 ms wird alles sichtbar geschaltet, damit
 * bei fehlendem Beobachter oder schnellem Scrollen nichts unsichtbar hängt.
 */
export function useReveal(key: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.ist-sichtbar)'));
    if (els.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('ist-sichtbar'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ist-sichtbar');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.03 },
    );
    els.forEach((el) => io.observe(el));

    const fallback = window.setTimeout(() => {
      els.forEach((el) => el.classList.add('ist-sichtbar'));
    }, 700);

    return () => {
      window.clearTimeout(fallback);
      io.disconnect();
    };
  }, [key]);
}
