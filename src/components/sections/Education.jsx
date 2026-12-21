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
        <div className="qualifications">{education.entries.map(item => (
          <article key={item.title}>
            <span className="tag">{item.label}</span><h3>{item.title}</h3><p>{item.details}</p>
            <details><summary>Coursework</summary><p>{item.description}</p><p>{item.areas.join(' · ')}</p>{item.additional && <p>{item.additional}</p>}</details>
          </article>
        ))}</div>
        <div className="honors">
          <article><span className="tag">{paper.year} · Publication</span><h3><a href="#research">{paper.journalName} ↗</a></h3><p>{paper.title}</p></article>
          {experience.awards.map(item => <article key={item.title}><span className="tag">{item.label}</span><span className="tag">{item.label}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
      </div>
    </section>
  );
}
