import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import avatar from '../../assets/images/hero-portrait.webp';
import mobileAvatar from '../../assets/images/hero-portrait-480.webp';
import '../../styles/portrait-tokens.css';
import { heroContent } from '../../data/siteContent.js';
import experience from '../../data/experience.js';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';

function Portrait() {
  const [turned, setTurned] = useState(false);
  const flipLabel = turned ? 'Tap to return' : 'Tap to flip';
  const pointerType = useRef(null);
  const stage = useRef(null);

  useEffect(() => {
    const element = stage.current;
    const hero = element.closest('section');
    const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    function reset() {
      element.style.removeProperty('--tilt-x');
      element.style.removeProperty('--tilt-y');
    }
    function tilt(event) {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      element.style.setProperty('--tilt-x', `${-6 * y}deg`);
      element.style.setProperty('--tilt-y', `${8 * x}deg`);
    }
    hero.addEventListener('pointermove', tilt);
    hero.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
    return () => {
      hero.removeEventListener('pointermove', tilt);
      hero.removeEventListener('pointerleave', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  useLayoutEffect(() => {
    if (!turned) return;
    function dismiss(event) {
      if (event.key === 'Escape') setTurned(false);
    }
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [turned]);

  return (
    <div className="portrait-stage" ref={stage}>
      {/* Trim the pale background inside the soft mask, in the original 800 × 1000 coordinates. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="portrait-edge" clipPathUnits="objectBoundingBox">
            <path transform="scale(.00125 .001)" d="
              M0 730 L251 730 Q283 708 303 678 Q309 670 309 650
              Q291 615 287 576 Q271 574 269 557 L262 503
              Q258 463 278 476 Q253 422 254 395 Q254 370 289 360
              Q279 347 290 328 Q286 284 318 276
              Q337 258 364 262 Q380 257 411 263 Q444 254 455 274
              Q492 263 514 288 Q551 284 556 311 Q560 326 551 334
              Q588 353 578 405 Q577 420 563 432 Q549 446 543 480
              Q559 470 549 518 L540 559 Q539 576 526 575
              Q520 630 497 664 Q495 678 510 694 L530 720 H800 V1000 H0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="portrait-scene">
        <span className="portrait-orb orb-large" aria-hidden="true" />
        <span className="portrait-orb orb-small" aria-hidden="true" />
        <span className="portrait-glass" aria-hidden="true" />
        <button type="button" className="portrait-print" aria-pressed={turned}
          aria-label={flipLabel}
          aria-describedby="print-description"
          onPointerEnter={event => {
            if (event.pointerType === 'mouse') setTurned(true);
          }}
          onPointerLeave={event => {
            if (event.pointerType === 'mouse') setTurned(false);
          }}
          onBlur={() => setTurned(false)}
          onPointerDown={event => {
            // WebKit can report a touch-generated click as a mouse click.
            pointerType.current = event.pointerType;
          }}
          onClick={event => {
            if (event.detail === 0 || pointerType.current !== 'mouse') {
              setTurned(value => !value);
            }
          }}>
          <span className="print-sheet">
            <span className="portrait-front">
              <picture className="portrait-cutout">
                <source media="(max-width: 600px) and (max-resolution: 2dppx)" srcSet={mobileAvatar} />
                <img src={avatar} width="800" height="1000" fetchPriority="high" alt={heroContent.portraitAlt} />
              </picture>
            </span>
            <span className="print-back" aria-hidden={!turned}>
              <small>Experience</small>
              {experience.roles.map(role => <strong key={role.title}>{role.title}<small>{role.details}</small></strong>)}
            </span>
          </span>
          <span className="portrait-hint" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11a9 9 0 0 1 15-6l3 3m0-6v6h-6M21 13a9 9 0 0 1-15 6l-3-3m0 6v-6h6" />
            </svg>
            {flipLabel}
          </span>
        </button>
      </div>
      <span id="print-description" className="sr-only">
        {turned ? 'Return to the photograph of Mehedi Hasan Emon' : 'Show professional experience on the reverse of the portrait'}
      </span>
      <span className="sr-only" aria-live="polite">{turned && experience.roles.map(r => r.title).join('. ')}</span>
    </div>
  );
}

export default function Hero() {
  const [first, ...rest] = heroContent.name.split(' ');
  return (
    <>
      <section className="hero engineered" aria-label={heroContent.sectionLabel}>
        <div className="signature">
          <p className="location">Based in Bangladesh</p>
          <h1>Mehedi <span>Hasan Emon</span></h1>
        </div>
        <Portrait />
        <div className="identity">
          <p className="role">{heroContent.role}</p>
          <p className="lead">{heroContent.introduction}</p>
          <div className="cta">
            {heroContent.actions.map(action => (
              <Button key={action.label} href={action.href} primary={action.primary}
                target={action.href.startsWith('#') ? undefined : '_blank'} rel="noopener noreferrer">
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      </section>
      <div className="stats">
        {heroContent.stats.map(stat => (
          <Reveal className="stat" key={stat.label}>
            <b>{stat.value}</b>
            {stat.href ? <a href={stat.href}>{stat.label} ↗</a> : <span>{stat.label}</span>}
          </Reveal>
        ))}
      </div>
    </>
  );
}
