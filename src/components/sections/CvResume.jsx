import { useEffect, useRef, useState } from 'react';
import { links } from '../../data/links.js';
import { researchProjects } from '../../data/projects.js';
import Reveal from '../ui/Reveal.jsx';

const files = [
  ['Resume', 'Full-stack development', links.resume],
  ['Curriculum vitae', 'Education, experience and projects', links.cv],
];

function Paper({ kind }) {
  return (
    <div aria-hidden="true" className={'paper-model ' + kind}>
      <div className="paper-leaves">
        <i /><i />
        <svg viewBox="0 0 88 112" fill="none">
          <path fill="#fffaf0" d="M0 0H88V112H0Z" />
          {kind === 'resume' ? <>
            <circle cx="20" cy="23" r="12" fill="#e86532"/>
            <path stroke="#252321" strokeWidth="5" d="M39 19h38M39 28h28M10 51h31M10 81h23"/>
            <path stroke="#968c7e" strokeWidth="2" d="M10 60h66M10 66h58M10 90h66M10 96h44"/>
          </> : kind === 'cv' ? <>
            <path fill="#272524" d="M0 0h32v112H0z"/>
            <path stroke="#ff8750" strokeWidth="4" d="M7 17h18M7 39h15M7 66h18"/>
            <path stroke="#ddd5c9" strokeWidth="2" d="M7 24h18M7 30h12M7 46h18M7 52h14M7 73h12"/>
            <path stroke="#252321" strokeWidth="4" d="M40 17h37M40 44h27M40 72h22"/>
            <path stroke="#968c7e" strokeWidth="2" d="M40 25h39M40 31h28M40 52h39M40 58h33M40 80h39M40 86h30M40 92h34"/>
          </> : <>
            <path stroke="#252321" strokeWidth="5" d="M10 14h68M10 23h46"/>
            <path stroke="#d44b14" strokeWidth="3" d="M9 50h15l5-12 9 23 8-30 9 24 6-10 6 5h12"/>
            {[10,47].map(x => <path key={x} transform={'translate('+x+' 0)'} stroke="#968c7e" strokeWidth="2" d="M0 71h30M0 78h30M0 85h30M0 92h30M0 99h21"/>)}
          </>}
        </svg>
      </div>
    </div>
  );
}

export default function CvResume() {
  const [selected, setSelected] = useState(null);
  const preview = useRef(null);
  useEffect(() => {
    if (!selected) return;
    const frame = requestAnimationFrame(() => {
      preview.current?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [selected]);
  return (
    <section id="cv">
      <Reveal as="h2">Resume and documents</Reveal>
      {files.map(([title, description, file], index) => (
        <Reveal as="article" className="document" key={title}>
          <div className="file-label">
            <Paper kind={index ? 'cv' : 'resume'} />
            <div><h3>{title}</h3><span className="muted">{description} · PDF</span></div></div>
          <div className="project-links">
            <button type="button" aria-label={selected === file ? 'Close preview of ' + title : 'Preview ' + title} aria-expanded={selected === file} onClick={() => setSelected(selected === file ? null : file)}>
              {selected === file ? 'Close preview' : 'Preview'}
            </button>
            <a href={file.view} aria-label={'Open ' + title} target="_blank" rel="noopener noreferrer">Open ↗</a>
            <a href={file.download} aria-label={'Download ' + title}>Download ↓</a>
          </div>
          {selected === file && (
            <div className="pdf-preview" ref={preview}>
              <iframe title={title + ' PDF preview'} src={file.view.replace('/view?usp=sharing', '/preview')}
                referrerPolicy="no-referrer" />
            </div>
          )}
        </Reveal>
      ))}
      <Reveal as="article" className="document">
        <div className="file-label">
          <Paper kind="publication" />
          <div><h3>Research publication</h3><span className="muted">Open Journal of Radiology · {researchProjects[0].year}</span></div>
        </div>
        <div className="project-links"><a href={'https://doi.org/' + researchProjects[0].doi}>Read publication ↗</a></div>
      </Reveal>
    </section>
  );
}
