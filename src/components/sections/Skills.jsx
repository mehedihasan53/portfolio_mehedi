import { useState } from 'react';
import skills from '../../data/skills.js';
import Reveal from '../ui/Reveal.jsx';

export default function Skills() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="spread" id="skills">
      <Reveal className="skill-intro">
        <h2>Technical expertise</h2>
        <div className="skill-stack" aria-hidden="true">
          {skills.map(([title], index) => (
            <span key={title} style={{ '--layer': index }} data-active={active === index} />
          ))}
        </div>
      </Reveal>
      <div>
        <dl className="expertise" id="expertise-list" data-expanded={expanded}>
          {skills.map(([title, items, icon], index) => (
            <div key={title} onPointerEnter={() => setActive(index)}>
              <dt>
                <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={icon} />
                  </svg>
                  {title}
                </button>
              </dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
        <button type="button" className="skills-toggle" aria-controls="expertise-list"
          aria-expanded={expanded} onClick={() => {
            if (expanded && active >= 3) setActive(0);
            setExpanded(!expanded);
          }}>
          {expanded ? 'Show fewer skills' : 'View all skills'}
          <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
      </div>
    </section>
  );
}
