import { useEffect, useRef } from 'react';
import { links } from '../../data/links.js';
import { labels } from '../../data/siteContent.js';
import Button from './Button.jsx';
import Chip from './Chip.jsx';
import ProjectArtwork from './ProjectArtwork.jsx';

const categoryLabels = {
  web: labels.webApp,
  hardware: labels.hardware,
  research: labels.research,
};

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project || !dialogRef.current) return undefined;
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement;
    dialog.showModal();
    closeButtonRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [project]);

  const isGitHubProfile = project?.codeLink === links.github;

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.projectDetails}
      aria-labelledby={project ? `dialog-title-${project.id}` : undefined}
      data-lenis-prevent
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      {project && (
        <>
          <Button
            className="tg x"
            aria-label={labels.closeProject}
            ref={closeButtonRef}
            onClick={() => dialogRef.current?.close()}
          >
            {labels.closeIcon}
          </Button>
          <ProjectArtwork project={project} />
          <div className="in">
            <span className="tag">{project.year ? `[${project.year}]` : categoryLabels[project.category]}</span>
            <h3 id={`dialog-title-${project.id}`} style={{ fontSize: 28, margin: '6px 0 8px' }}>{project.title}</h3>
            <p className="muted" style={{ margin: 0 }}>{project.description}</p>
            {project.authors && (
              <div className="muted sm" style={{ margin: '14px 0 18px' }}>
                <p style={{ margin: '0 0 8px' }}><strong>Authors:</strong> {project.authors.join('; ')}</p>
                <p style={{ margin: '0 0 8px' }}><strong>Journal Name:</strong> {project.journalName}</p>
                <p style={{ margin: '0 0 8px' }}><strong>Volume, Issue and Pages:</strong> {project.volumeIssuePages}</p>
                <p style={{ margin: '0 0 8px' }}><strong>Publisher:</strong> {project.publisher}</p>
                <p style={{ margin: 0 }}><strong>Publication Status:</strong> {project.publicationStatus}</p>
              </div>
            )}
            {project.features?.length > 0 && (
              <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            )}
            {project.tech?.length > 0 && (
              <div className="chips" style={{ margin: '0 0 20px' }}>
                {project.tech.map((item) => <Chip key={item}>{item}</Chip>)}
              </div>
            )}
            <div className="cta" style={{ margin: 0 }}>
              {project.note ? (
                <span className="muted sm">{project.note}</span>
              ) : (
                <>
                  {project.liveLink && (
                    <Button href={project.liveLink} primary target="_blank" rel="noopener noreferrer">
                      {labels.liveDemoText}
                    </Button>
                  )}
                  {project.codeLink && (
                    <Button href={project.codeLink} primary={!project.liveLink} target="_blank" rel="noopener noreferrer">
                      {isGitHubProfile ? labels.githubProfileText : labels.sourceCodeText}
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
