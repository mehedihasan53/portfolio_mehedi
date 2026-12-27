import { useEffect, useRef } from 'react';
import { actionsFor, detailPath } from '../../data/projects.js';
import { labels } from '../../data/siteContent.js';
import Button from './Button.jsx';
import Chip from './Chip.jsx';
import ProjectArtwork from './ProjectArtwork.jsx';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project || !dialogRef.current) return undefined;
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement;
    dialog.showModal();
    dialog.scrollTop = 0;
    closeButtonRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [project]);

  const actions = project ? actionsFor(project) : [];

  return (
    <dialog
      className="study"
      ref={dialogRef}
      aria-label={labels.projectDetails}
      aria-labelledby={project ? `dialog-title-${project.id}` : undefined}
      data-lenis-prevent
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <>
          <div className="study-bar">
            <span className="tag">{project.journalName ?? project.category}</span>
            <Button
              className="tg x"
              aria-label={labels.closeProject}
              ref={closeButtonRef}
              onClick={onClose}
            >
              {labels.closeIcon}
            </Button>
          </div>
          {project.illustration ? (
            <figure>
              <img className="art" alt={project.illustration.alt} src={project.illustration.src} />
              <figcaption>Illustrative hardware · Original prototype photo unavailable</figcaption>
            </figure>
          ) : <ProjectArtwork project={project} />}
          <div className="in">
            {project.status && <p className="sm">{project.status}</p>}
            <h3 id={`dialog-title-${project.id}`} style={{ fontSize: 28, margin: '6px 0 8px' }}>{project.title}</h3>
            <p className="muted" style={{ margin: 0 }}>{project.description}</p>
            {project.privacy !== 'private' && <a className="text-link" href={detailPath(project)}>Open project page →</a>}
            {project.note && <p>{project.note}</p>}
            {project.study && (
              <dl className="study-notes">
                {Object.entries({
                  Problem: project.study.problem,
                  Solution: project.study.solution,
                  'My contribution': project.study.contribution,
                  'Engineering challenge': project.study.challenge,
                }).map(([label, copy]) => <div key={label}><dt>{label}</dt><dd>{copy}</dd></div>)}
              </dl>
            )}
            {project.study?.engineering && (
              <details className="engineering-notes">
                <summary>How it works</summary>
                <dl className="study-notes">
                  {project.study.engineering.map(([label, copy]) => (
                    <div key={label}><dt>{label}</dt><dd>{copy}</dd></div>
                  ))}
                </dl>
              </details>
            )}
            {project.verifiedFeatures?.length > 0 && <h4>Key features</h4>}
            {project.verifiedFeatures?.length > 0 && (
              <ul>{project.verifiedFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            )}
            {project.plannedFeatures?.length > 0 && (
              <>
                <h4>Planned modules</h4>
                <ul>{project.plannedFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </>
            )}
            {project.scope && (
              <>
                <h4>Design scope</h4>
                <ul>{project.scope.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </>
            )}
            {project.tech?.length > 0 && <h4>Technology</h4>}
            {project.tech?.length > 0 && (
              <div className="chips" style={{ margin: '0 0 20px' }}>
                {project.tech.map((item) => <Chip key={item}>{item}</Chip>)}
              </div>
            )}
            {(actions.length > 0 || project.privateSource) && (
              <div className="cta" style={{ margin: 0 }}>
                {actions.map(({ href, label }, index) => (
                  <Button key={href} href={href} primary={index === 0} target="_blank" rel="noopener noreferrer">
                    {label}
                  </Button>
                ))}
                {project.privateSource && (
                  <span className="chip">Source Code Private <span aria-hidden="true">🔒</span></span>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
