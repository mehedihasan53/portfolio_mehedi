import { useEffect, useRef, useState } from 'react';
import Forms from '../workbench/Forms.jsx';
import { featuredProjects, actionsFor, artworkFor, detailPath } from '../../data/projects.js';
import useProjectModal from '../../hooks/useProjectModal.js';
import ProjectModal from '../ui/ProjectModal.jsx';
import Reveal from '../ui/Reveal.jsx';

function ProjectThumbnail({ shot }) {
  const preview = shot.src.replace(/\.jpg$/, '-800.webp');
  return (
    <img width="816" height="510" loading="lazy" decoding="async" fetchPriority="low"
      src={shot.src} srcSet={preview === shot.src ? undefined : preview + ' 800w, ' + shot.src + ' ' + shot.width + 'w'}
      sizes="(max-width: 760px) 81vw, (max-width: 960px) 55vw, min(31vw, 510px)" alt={shot.alt} />
  );
}

export default function Projects() {
  const { project, openProject, closeProject } = useProjectModal();
  const gallery = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const rows = [...gallery.current.querySelectorAll('.exhibit')];
    let frame;
    function update() {
      frame = 0;
      const center = innerHeight * .52;
      const index = rows.findIndex(row => row.getBoundingClientRect().bottom > center);
      setActive(index < 0 ? rows.length - 1 : index);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(gallery.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
    };
  }, []);
  const current = featuredProjects[active];
  return (
    <section id="projects">
      <Reveal as="h2">Selected projects</Reveal>
      <div className="gallery" ref={gallery}>
        <aside className="gallery-index" aria-hidden="true">
          <Forms index={active} />
          <div className="index-copy">
            <span>{String(active + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}</span>
            <strong key={current.id}>{current.focus ?? current.category}</strong>
          </div>
        </aside>
        <div className="exhibits">
          {featuredProjects.map(item => {
            const shot = artworkFor(item) ?? item.illustration;
            const caption = 'Illustrative hardware';
            const live = actionsFor(item).find(action => action.href === item.liveUrl);
            return (
              <article key={item.id} className="exhibit" data-project={item.id}>
                <div className="project-copy">
                  <span className="tag">{item.category}</span>
                  <h3>{item.privacy === 'private' ? item.title : <a href={detailPath(item)}>{item.title}</a>}</h3>
                  {item.status !== 'Live' && <strong>{item.status}</strong>}
                  <p>{item.description}</p>
                  {item.verifiedFeatures.length > 0 && <ul className="feature-list">
                    {item.verifiedFeatures.slice(0, 2).map(feature => <li key={feature}>{feature}</li>)}
                  </ul>}
                  {item.privacy === 'public' && (
                    <ul className="stack-note" aria-label="Core technologies">
                      {item.tech.slice(0, 5).map(name => <li key={name}>{name}</li>)}
                    </ul>
                  )}
                  {item.privacy === 'private' ? (
                    <details>
                      <summary>Technology and planned modules</summary>
                      <p>{item.tech.join(' · ')}</p>
                      <h4>Planned modules</h4>
                      <ul>{item.plannedFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul>
                    </details>
                  ) : null}
                  {(item.privacy !== 'private' || live) && (
                    <div className="project-links">
                      {item.privacy !== 'private' && <button type="button" onClick={() => openProject(item)} aria-haspopup="dialog">
                        {item.study ? 'Read case study' : 'View details'} +
                      </button>}
                      {live && <a href={live.href} target="_blank" rel="noopener noreferrer">{live.label}</a>}
                    </div>
                  )}
                </div>
                {item.privacy === 'private' && item.illustration ? (
                  <div className="exhibit-image illustration">
                    <ProjectThumbnail shot={item.illustration} />
                  </div>
                ) : shot && <button type="button" className="exhibit-image" aria-label={(item.illustration ? caption + ' — ' : '') + 'Open ' + item.title + (item.study ? ' case study' : ' details')}
                  aria-haspopup="dialog" onClick={() => openProject(item)}>
                  <ProjectThumbnail shot={shot} />
                  {item.illustration && <span className="image-note">{caption}</span>}
                </button>}
              </article>
            );
          })}
        </div>
      </div>
      <ProjectModal project={project} onClose={closeProject} />
    </section>
  );
}
