import education from '../../data/education.js';
import Card from '../ui/Card.jsx';
import Chip from '../ui/Chip.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Education() {
  return (
    <section id="education">
      <SectionHeading eyebrow={education.eyebrow} title={education.title} />
      <div className="edu">
        {education.entries.map((entry) => (
          <Card className="big" key={entry.title}>
            <span className="lvl">{entry.label}</span>
            <h3 style={entry.areasTitle ? { fontSize: 24, marginTop: 10 } : { marginTop: 10 }}>{entry.title}</h3>
            <div className="muted sm">{entry.details}</div>
            <p className="muted sm" style={{ margin: entry.areasTitle ? '12px 0 0' : '10px 0 0', ...(entry.areasTitle ? { maxWidth: 720 } : {}) }}>
              {entry.description}
            </p>
            {entry.areasTitle && (
              <>
                <div className="eyebrow" style={{ marginTop: 18, color: 'var(--pop)' }}>{entry.areasTitle}</div>
                <div className="chips">{entry.areas.map((area) => <Chip key={area}>{area}</Chip>)}</div>
                <div className="muted sm" style={{ marginTop: 16 }}>{entry.additional}</div>
              </>
            )}
            {!entry.areasTitle && (
              <div className="chips">{entry.areas.map((area) => <Chip key={area}>{area}</Chip>)}</div>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
