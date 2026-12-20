import { useState } from 'react';

export type Theme = 'light' | 'dark';

// index.html sets data-theme before first paint; this hook flips it and remembers the visitor's choice.
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('ag-theme', next);
    setTheme(next);
  };
  return [theme, toggle] as const;
}
