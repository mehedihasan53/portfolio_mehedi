import Button from '../ui/Button.jsx';
import { labels } from '../../data/siteContent.js';
import useTheme from '../../hooks/useTheme.js';

export default function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <Button className="tg" onClick={toggleTheme} aria-label={labels.toggleTheme}>
      {labels.themeIcon}
    </Button>
  );
}
