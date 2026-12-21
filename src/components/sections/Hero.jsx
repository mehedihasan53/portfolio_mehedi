import Forms from '../workbench/Forms.jsx';
import { useState } from 'react';
import avatar from '../../assets/images/avatar.jpg';
import { heroContent } from '../../data/siteContent.js';
import experience from '../../data/experience.js';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';

function Portrait() {
  const [turned, setTurned] = useState(false);

  return (
    <div className="portrait-stage">
      <Forms />
      <button type="button" className="portrait-print" aria-pressed={turned}
        aria-labelledby="print-label" aria-describedby="print-description"
        onClick={() => setTurned(value => !value)}>
        <span className="print-sheet">
          <img src={avatar} width="800" height="1000" fetchPriority="high" alt={heroContent.portraitAlt} />
          <span className="print-back" aria-hidden={!turned}>
            <small>Experience</small>
            {experience.roles.map(role => <strong key={role.title}>{role.title}<small>{role.details}</small></strong>)}
          </span>
        </span>
        <span className="print-tab" id="print-label">{turned ? 'Portrait' : 'Flip print'} ↻</span>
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
