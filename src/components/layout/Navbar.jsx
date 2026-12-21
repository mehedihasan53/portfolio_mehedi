import { useEffect, useRef, useState } from 'react';
import { navigation } from '../../data/links.js';
import { labels } from '../../data/siteContent.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from './ThemeToggle.jsx';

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
            <a href={item.href} aria-current={current === item.href ? 'location' : undefined} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button href={navigation.hireMe.href} aria-current={current === navigation.hireMe.href ? 'location' : undefined} onClick={() => setMenuOpen(false)} primary>{navigation.hireMe.label}</Button>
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
