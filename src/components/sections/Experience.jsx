import experience from '../../data/experience.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import Card from '../ui/Card.jsx';
import Chip from '../ui/Chip.jsx';

export default function Experience() {
  return (
    <section id="experience">
      <SectionHeading eyebrow={experience.eyebrow} title={experience.title} />
      <Reveal className="tl">
        <h3>{experience.role.title}</h3>
        <div className="muted sm">{experience.role.details}</div>
        <ul>{experience.role.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
      </Reveal>
      <Reveal as="h3" style={{ margin: '44px 0 16px', fontSize: 22 }}>{experience.awardsTitle}</Reveal>
      <div className="two">
        {experience.awards.map((award) => (
          <Card key={award.title}>
            <span className="lvl">{award.label}</span>
            <h3 style={{ marginTop: 10 }}>{award.title}</h3>
            <p className="muted sm" style={{ margin: '8px 0 0' }}>{award.description}</p>
            <div className="chips">{award.skills.map((skill) => <Chip key={skill}>{skill}</Chip>)}</div>
          </Card>
        ))}
      </div>
    </section>
  );
}
