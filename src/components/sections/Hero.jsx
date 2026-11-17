import avatar from '../../assets/images/avatar.jpg';
import { heroContent } from '../../data/siteContent.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Hero() {
  return (
    <>
      <section className="hero" aria-label={heroContent.sectionLabel}>
        <div>
          <Reveal as="span" className="badge"><i className="dot" />{heroContent.badge}</Reveal>
          <Reveal as="h1">
            {heroContent.headline[0]}<em>{heroContent.headline[1]}</em>{heroContent.headline[2]}
          </Reveal>
          <Reveal as="p" className="lead">{heroContent.introduction}</Reveal>
          <Reveal className="cta">
            {heroContent.actions.map((action) => (
              <Button
                key={action.label}
                href={action.href}
                primary={action.primary}
                target={action.href.startsWith('#') ? undefined : '_blank'}
                rel={action.href.startsWith('#') ? undefined : 'noopener noreferrer'}
              >
                {action.label}
              </Button>
            ))}
          </Reveal>
        </div>
        <div className="pw">
          <Reveal className="photo">
            <img id="avatar" alt={heroContent.portraitAlt} src={avatar} />
          </Reveal>
          <div className="pside">
            {heroContent.quickFacts.map((fact) => (
              <div className="mini" key={fact.label}>
                <b>{fact.label}</b><span>{fact.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="stats">
        {heroContent.stats.map((stat) => (
          <Card className="stat" key={stat.label}>
            <b>{stat.value}</b><span>{stat.label}</span>
          </Card>
        ))}
      </div>
    </>
  );
}
