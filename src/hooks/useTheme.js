import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'theme-pref';
const COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)';

function getSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY);
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null;
  } catch {
    return null;
  }
}

function getSystemTheme() {
  return window.matchMedia(COLOR_SCHEME_QUERY).matches ? 'dark' : 'light';
}

function updateThemeColor(theme) {
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute('content', theme === 'dark' ? '#101112' : '#F3F0E8');
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeColor(theme);
}

export default function useTheme() {
  const [theme, setTheme] = useState(() => getSavedTheme() || getSystemTheme());
  const userSelectedTheme = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY);
    const syncSystemTheme = (event) => {
      if (getSavedTheme() || userSelectedTheme.current) return;
      const systemTheme = event.matches ? 'dark' : 'light';
      setTheme(systemTheme);
      document.documentElement.removeAttribute('data-theme');
      updateThemeColor(systemTheme);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', syncSystemTheme);
      return () => mediaQuery.removeEventListener('change', syncSystemTheme);
    }

    mediaQuery.addListener(syncSystemTheme);
    return () => mediaQuery.removeListener(syncSystemTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    userSelectedTheme.current = true;
    setTheme(nextTheme);
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Theme selection still works when storage is unavailable.
    }
  }, [theme]);

  return { theme, toggleTheme };
}
