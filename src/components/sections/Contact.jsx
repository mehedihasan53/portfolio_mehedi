import { useState } from 'react';
import { contactContent, sectionHeadings, labels } from '../../data/siteContent.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactContent.email);
      setCopyStatus(labels.copySuccess);
    } catch {
      setCopyStatus(labels.copyFallback);
    }
  }

  return (
    <section id="contact">
      <Card className="contact">
        <div className="eyebrow">{sectionHeadings.contact.eyebrow}</div>
        <h2>{sectionHeadings.contact.title}</h2>
        <p className="muted" style={{ maxWidth: 480, margin: '0 auto 24px' }}>{contactContent.description}</p>
        <div className="soc">
          {contactContent.actions.map((action) => (
            action.action === 'copy'
              ? <Button key={action.label} onClick={copyEmail}>{action.label}</Button>
              : (
                <Button
                  key={action.label}
                  href={action.href}
                  primary={action.primary}
                  target={action.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={action.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                >
                  {action.label}
                </Button>
              )
          ))}
        </div>
        <span
          aria-live="polite"
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            whiteSpace: 'nowrap',
            border: 0,
          }}
        >
          {copyStatus}
        </span>
      </Card>
    </section>
  );
}
