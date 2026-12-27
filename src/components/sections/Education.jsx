import education from '../../data/education.js';
import experience from '../../data/experience.js';
import { researchProjects } from '../../data/projects.js';
import Reveal from '../ui/Reveal.jsx';

export default function Education() {
  const [paper] = researchProjects;
  return (
    <section id="education">
      <Reveal as="h2">Education and achievements</Reveal>
      <div className="spread">
        <div className="qualifications">{education.entries.map((item, index) => (
          <Reveal as="article" key={item.title}>
            <div className="credential">
              <svg viewBox="0 0 88 64" width="88" height="64" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                {index === 0 ? <>
                  <path d="M4 22 44 4l40 18-40 18zM18 29v16q26 21 52 0V29M80 24v24" />
                  <path d="m44 22 36 1M76 56l4-9 4 9" />
                </> : <>
                  <rect x="6" y="5" width="76" height="54" rx="6"/>
                  <path d="M6 18h76M14 12h4m4 0h4m4 0h4M34 30l-10 9 10 9m20-18 10 9-10 9M48 26l-8 26"/>
                </>}
              </svg>
              <div><span className="tag">{item.label}</span><strong>{item.institution}</strong></div>
            </div>
            <h3>{item.title}</h3><p>{item.details}</p>
            <details>
              <summary>{item.additional ? 'Coursework and background' : 'Coursework'}</summary>
              <p>{item.areas.join(' · ')}</p>
              {item.additional && <p>{item.additional}</p>}
            </details>
          </Reveal>
        ))}</div>
        <div className="honors">
          <article><span className="tag">{paper.year} · Publication</span><h3><a href={'https://doi.org/' + paper.doi}>{paper.journalName} ↗</a></h3><p>{paper.title}</p></article>
          {experience.awards.map(item => <article key={item.title}><span className="tag">{item.label}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
      </div>
    </section>
  );
}
