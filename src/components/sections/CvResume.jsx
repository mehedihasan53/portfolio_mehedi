import { cvContent } from '../../data/siteContent.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function CvResume() {
  return (
    <section id="cv">
      <SectionHeading eyebrow={cvContent.eyebrow} title={cvContent.title} />
      <div className="cvg">
        {cvContent.documents.map((document) => (
          <Card key={document.title}>
            <div style={{ fontSize: 26 }}>{document.icon}</div>
            <h3>{document.title}</h3>
            <p className="muted sm">{document.description}</p>
            <div className="cta" style={{ margin: 0 }}>
              {document.actions.map((action) => (
                <Button
                  key={action.label}
                  href={action.href}
                  primary={action.primary}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
