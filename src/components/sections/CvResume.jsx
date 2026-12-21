import { useState } from 'react';
import { links } from '../../data/links.js';
import { researchProjects } from '../../data/projects.js';
import Reveal from '../ui/Reveal.jsx';

const files = [
  ['Resume', 'Full-stack development', links.resume],
  ['Curriculum vitae', 'Education, experience and projects', links.cv],
];

export default function CvResume() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="cv">
      <Reveal as="h2">Resume and documents</Reveal>
      {files.map(([title, description, file]) => (
        <article className="document" key={title}>
          <div className="file-label">
            <svg width="46" height="54" viewBox="0 0 46 54" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 2H29L42 15V52H4Z M29 2V15H42 M12 23H33 M12 30H33 M12 37H25" />
            </svg>
            <div><h3>{title}</h3><span className="muted">{description} · PDF</span></div></div>
          <div className="project-links">
            <button type="button" aria-expanded={selected === file} onClick={() => setSelected(selected === file ? null : file)}>
              {selected === file ? 'Close preview' : 'Preview'}
            </button>
            <a href={file.view} target="_blank" rel="noopener noreferrer">Open ↗</a>
            <a href={file.download}>Download ↓</a>
          </div>
          {selected === file && (
            <iframe title={title + ' PDF preview'} src={file.view.replace('/view?usp=sharing', '/preview')}
              referrerPolicy="no-referrer" />
          )}
        </article>
      ))}
      <article className="document"><h3>Research publication</h3>
        <a href={'https://doi.org/' + researchProjects[0].doi}>Open Journal of Radiology ↗</a>
      </article>
    </section>
  );
}
