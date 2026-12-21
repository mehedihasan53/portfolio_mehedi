import Button from '../ui/Button.jsx';
import { labels } from '../../data/siteContent.js';
import useTheme from '../../hooks/useTheme.js';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'dark' ? labels.themeToLight : labels.themeToDark;

  return (
    <Button
      className="tg theme-switch"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={theme === 'dark'}
      title={label}
    >
      <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" aria-hidden="true">
        {theme === 'dark' ? <><circle cx="12" cy="12" r="4" /><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" /></> :
          <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />}
      </svg>
    </Button>
  );
}
