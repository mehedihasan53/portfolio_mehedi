import { useLayoutEffect, useState } from 'react';
import avatar from '../../assets/images/avatar.jpg';
import { heroContent } from '../../data/siteContent.js';
import experience from '../../data/experience.js';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';

function Portrait() {
  const [turned, setTurned] = useState(false);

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
      <figure className="portrait-print" tabIndex={0} data-turned={turned}
        aria-label="Mehedi Hasan Emon — portrait and professional experience"
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') setTurned(true);
        }}
        onPointerLeave={event => {
          if (event.pointerType === 'mouse') setTurned(false);
        }}
        onFocus={event => {
          if (event.currentTarget.matches(':focus-visible')) setTurned(true);
        }}
        onBlur={() => setTurned(false)}>
        <span className="print-sheet">
          <span className="portrait-front" aria-hidden={turned}>
            <span className="portrait-monogram" aria-hidden="true" />
            <img src={avatar} width="800" height="1000" fetchPriority="high" alt={heroContent.portraitAlt} />
          </span>
          <span className="print-back" aria-hidden={!turned}>
            <small>Experience</small>
            {experience.roles.map(role => <strong key={role.title}>{role.title}<small>{role.details}</small></strong>)}
          </span>
        </span>
      </figure>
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
