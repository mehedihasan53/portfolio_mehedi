import { aboutContent } from '../../data/siteContent.js';
import Card from '../ui/Card.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function About() {
  return (
    <section id="about">
      <SectionHeading eyebrow={aboutContent.eyebrow} title={aboutContent.title} />
      <div className="two">
        <Card>
          <h3>{aboutContent.journey.title}</h3>
          {aboutContent.journey.paragraphs.map((paragraph, index) => (
            <p
              className={`${index > 0 ? 'muted ' : ''}sm`}
              style={{ margin: index === 0 ? '8px 0 10px' : index === 1 ? '0 0 10px' : 0 }}
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
        </Card>
        <div style={{ display: 'grid', gap: 18 }}>
          {aboutContent.highlights.map((highlight) => (
            <Card key={highlight.title}>
              <h3>{highlight.title}</h3>
              <p className="muted sm" style={{ margin: '8px 0 0' }}>{highlight.description}</p>
            </Card>
          ))}
        </div>
      </div>
      <div className="pill3">
        {aboutContent.values.map((value) => (
          <Card key={value.title}>
            <div className="ic">{value.icon}</div>
            <h3>{value.title}</h3>
            <p className="muted sm" style={{ margin: 0 }}>{value.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
