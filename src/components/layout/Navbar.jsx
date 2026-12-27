import { useEffect, useRef, useState } from 'react';
import { navigation } from '../../data/links.js';
import { labels } from '../../data/siteContent.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const sectionIcons = {
  '#about': 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
  '#experience': 'M3 7h18v13H3zM8 7V4h8v3M3 12h18M12 11v3',
  '#projects': 'M3 5h7l2 3h9v12H3zM3 11h18',
  '#skills': 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  '#research': 'M9 3h6M10 3v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',
  '#education': 'm2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
  '#cv': 'M6 3h8l5 5v13H6zM14 3v5h5M9 12h7M9 16h5',
};

function NavIcon({ path }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const header = useRef(null);
  const [current, setCurrent] = useState('');
  useEffect(() => {
    let observer;
    function observeSections() {
      observer?.disconnect();
      const probe = Math.round(window.innerHeight * .34);
      observer = new IntersectionObserver(entries => {
        const hit = entries.find(entry => entry.isIntersecting);
        setCurrent(hit?.target.id ? '#' + hit.target.id : '');
      }, { rootMargin: `-${probe}px 0px -${window.innerHeight - probe - 1}px 0px` });
      document.querySelectorAll('main > section').forEach(section => observer.observe(section));
    }
    observeSections();
    window.addEventListener('resize', observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const nav = header.current;
    nav.querySelector('.links a')?.focus({ preventScroll: true });
    function dismiss(event) {
      if (!nav.contains(event.target)) setMenuOpen(false);
    }
    const desktop = matchMedia('(min-width: 861px)');
    const close = () => setMenuOpen(false);
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [menuOpen]);

  return (
    <header ref={header} onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector('.mn')?.focus();
      }
    }}>
      <nav className="nav" aria-label={labels.mainNavigation}>
        <a className="logo" href="#top" aria-label="Mehedi Hasan Emon, home" onClick={() => setMenuOpen(false)}>
          <img src="/favicon.svg" alt="" width="92" height="34" />
        </a>
        <div className={`links${menuOpen ? ' open' : ''}`} id="navigation-links" data-lenis-prevent>
          {navigation.sections.map((item) => (
            <a href={item.href} aria-current={current === item.href ? 'location' : undefined} key={item.href} onClick={() => setMenuOpen(false)}>
              <NavIcon path={sectionIcons[item.href]} />
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <Button href={navigation.hireMe.href} aria-current={current === navigation.hireMe.href ? 'location' : undefined} onClick={() => setMenuOpen(false)} primary>
            <NavIcon path="M3 5h18v14H3zM3 6l9 7 9-7" />
            {navigation.hireMe.label}
          </Button>
          <ThemeToggle />
          <Button
            className="tg mn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
            aria-expanded={menuOpen}
            aria-controls="navigation-links"
          >
            <NavIcon path={menuOpen ? 'M5 5l14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h12'} />
          </Button>
        </div>
      </nav>
    </header>
  );
}
