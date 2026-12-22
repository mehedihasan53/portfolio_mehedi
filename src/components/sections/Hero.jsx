import { useLayoutEffect, useRef, useState } from 'react';
import avatar from '../../assets/images/avatar.jpg';
import { heroContent } from '../../data/siteContent.js';
import experience from '../../data/experience.js';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';

function Portrait() {
  const [turned, setTurned] = useState(false);
  const pointerType = useRef(null);

  useLayoutEffect(() => {
    if (!turned) return;
    function dismiss(event) {
      if (event.key === 'Escape') setTurned(false);
    }
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [turned]);

  return (
    <div className="portrait-stage">
      <button type="button" className="portrait-print" aria-pressed={turned}
        aria-label="Show Mehedi Hasan Emon’s professional experience"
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
            <span className="portrait-arches" aria-hidden="true">
              <span /><span /><span /><span />
            </span>
            <img src={avatar} width="800" height="1000" fetchPriority="high" alt={heroContent.portraitAlt} />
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
          {turned ? 'Tap to return' : 'Tap to flip'}
        </span>
      </button>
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
