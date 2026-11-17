import { useEffect } from 'react';

export default function useTheme() {
  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem('theme-pref');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', savedTheme);
      }
    } catch {
      // The system color scheme remains active when storage is unavailable.
    }
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'dark'
      || (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const nextTheme = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);

    try {
      window.localStorage.setItem('theme-pref', nextTheme);
    } catch {
      // Theme selection still works when storage is unavailable.
    }
  }

  return { toggleTheme };
}
