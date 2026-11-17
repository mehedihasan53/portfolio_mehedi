import skills from '../../data/skills.js';
import Card from '../ui/Card.jsx';
import Chip from '../ui/Chip.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Skills() {
  return (
    <section id="skills">
      <SectionHeading eyebrow={skills.eyebrow} title={skills.title} />
      <div className="skills">
        {skills.groups.map((group) => (
          <Card
            key={group.title}
            style={group.fullWidth ? { gridColumn: '1 / -1' } : undefined}
          >
            <h3>{group.title}</h3>
            <div className="chips">{group.items.map((skill) => <Chip key={skill}>{skill}</Chip>)}</div>
          </Card>
        ))}
      </div>
    </section>
  );
}
