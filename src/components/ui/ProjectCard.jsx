import Card from './Card.jsx';
import ProjectArtwork from './ProjectArtwork.jsx';
import { labels } from '../../data/siteContent.js';

const categoryLabels = {
  web: labels.webApp,
  hardware: labels.hardware,
  research: labels.research,
};

export default function ProjectCard({ project, onSelect }) {
  return (
    <Card
      as="button"
      className="pc"
      type="button"
      aria-label={labels.openProject(project.title)}
      onClick={() => onSelect(project)}
    >
      <div className="ab"><ProjectArtwork project={project} /></div>
      <div className="bd">
        <span className="tag">{project.year ? `[${project.year}]` : categoryLabels[project.category]}</span>
        <h3 style={{ margin: 0 }}>{project.title}</h3>
        <p className="muted sm" style={{ margin: 0 }}>{project.description}</p>
        <span className="go">{labels.viewDetails}</span>
      </div>
    </Card>
  );
}
