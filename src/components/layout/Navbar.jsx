import { useState } from 'react';
import { navigation } from '../../data/links.js';
import { labels } from '../../data/siteContent.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <nav className="nav" aria-label={labels.mainNavigation}>
        <a className="logo" href="#top">{navigation.brand}<i>{navigation.brandDot}</i></a>
        <div className={`links${menuOpen ? ' open' : ''}`} id="navigation-links">
          {navigation.sections.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button href={navigation.hireMe.href} primary>{navigation.hireMe.label}</Button>
          <ThemeToggle />
          <Button
            className="tg mn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
            aria-expanded={menuOpen}
            aria-controls="navigation-links"
          >
            {menuOpen ? labels.menuCloseIcon : labels.menuOpenIcon}
          </Button>
        </div>
      </nav>
    </header>
  );
}
