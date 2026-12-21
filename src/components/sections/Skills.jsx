import skills from '../../data/skills.js';
import Reveal from '../ui/Reveal.jsx';

export default function Skills() {
  return (
    <section className="spread" id="skills">
      <Reveal as="h2">Technical expertise</Reveal>
      <dl className="expertise">
        {skills.map(([title, items]) => (
          <div key={title}><dt>{title}</dt><dd>{items}</dd></div>
        ))}
      </dl>
    </section>
  );
}
