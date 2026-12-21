import React, { useState, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import portrait from '../src/assets/images/avatar.jpg';
import { featuredProjects, researchProjects } from '../src/data/projects.js';
import { links } from '../src/data/links.js';
import './preview.css';

const Sculpture = lazy(() => import('./Sculpture.jsx'));
const concept = location.pathname.split('/')[2] || 'a';
const [work] = featuredProjects;
const [paper] = researchProjects;
const name = 'Mehedi Hasan Emon';
const titles = {a:'Engineered by Mehedi', b:'The Digital Atelier', c:'Inside the Engineering Process'};
document.title = titles[concept] + ' — ' + name;
document.body.className = concept;

function Photo() {
  return <img width="800" height="1000" src={portrait} alt={name} fetchPriority="high" />;
}

function Lines({words}) {
  return <h1>{words.map((word,i) => <span key={word}><b style={{animationDelay:i*95+'ms'}}>{word}</b>{' '}</span>)}</h1>;
}

function Header() {
  const menu = <nav aria-label="Portfolio"><a href="#work">Work</a><a href="#paper">Research</a></nav>;
  return <header>
    <a href="#intro" className="brand">{concept==='b' ? 'M. Emon' : 'ME' }<i aria-hidden="true"/></a>
    {concept==='b' ? (
      <details onKeyDown={e=>{if(e.key==='Escape') e.currentTarget.open=false;}}
        onClick={e=>{if(e.target.closest('a')) e.currentTarget.open=false;}}>
        <summary>Index</summary>
        {menu}
      </details>
    ) : concept==='a' && menu}
    <a href={'mailto:'+links.email}>Contact ↗</a>
  </header>;
}

function Engineered() {
  const [flip,set] = useState(false);
  function tilt(e) {
    if(e.pointerType!=='mouse') return;
    const el=e.currentTarget, box=el.getBoundingClientRect();
    el.style.setProperty('--yaw', ((e.clientX-box.left)/box.width-.5)*12+'deg');
    el.style.setProperty('--pitch', (.5-(e.clientY-box.top)/box.height)*10+'deg');
  }
  return <section className="hero">
    <div className="intro">
      <small>Engineered by Mehedi</small>
      <Lines words={['Mehedi','Hasan','Emon.']}/>
      <p>Software engineer building full-stack applications and researching medical imaging.</p>
      <a className="action" href="#work">Selected work ↓</a>
    </div>
    <button className="print" onPointerMove={tilt} onPointerLeave={e=>e.currentTarget.removeAttribute('style')}
      aria-pressed={flip} onClick={()=>set(!flip)} aria-label="Flip portrait to view engineering experience">
      <span className="turn">
        <span className="front"><Photo/></span>
        <span className="back" aria-hidden={!flip}><small>Experience</small>Digitex Crew<em>Junior Software Engineer</em></span>
      </span>
      <span className="stamp">{flip?'Portrait':'Flip print'} ↻</span>
    </button>
    <span className="sr" aria-live="polite">{flip && 'Junior Software Engineer at Digitex Crew.'}</span>
    <small className="folio">Bangladesh　 /　 Portfolio 2026</small>
  </section>;
}

function Atelier() {
  const [open,set]=useState(false);
  return <section className="hero">
    <button className="book" aria-pressed={open} onClick={()=>set(!open)} aria-label="Open photographic folio">
      <span className="leaf"><Photo/></span>
      <span className="insert" aria-hidden={!open}><img src={work.screenshots[0].src} alt={work.screenshots[0].alt} /></span>
      <span className="caption">{open?'Close folio −':'Open folio +'}</span>
    </button>
    <div className="intro">
      <Lines words={['Mehedi','Hasan Emon']}/>
      <p>I’m a software engineer in Bangladesh. I build full-stack applications and study how deep learning can improve ultrasound images.</p>
      <a href="#work" className="action">Explore selected work ↘</a>
    </div>
    <small className="folio">The Digital Atelier　 /　 2026</small>
  </section>;
}

const layers=[
  ['Engineering','I build React interfaces and Node.js APIs for full-stack web applications.','View CV ↗',links.cv.view],
  ['Projects',work.description,'Explore BloodConnect ↓','#work'],
  ['Research','I study how deep learning can enhance ultrasound images across five organs.','View publication ↓','#paper']
];
function Process() {
  const [index,set]=useState(0);
  const [title,description,label,href]=layers[index];
  return <section className="hero">
    <div className="intro">
      <div className="byline"><Photo/><div>{name}<small>Software Engineer</small></div></div>
      <Lines key={index} words={[title]}/>
      <div aria-live="polite"><p>{description}</p><a href={href} className="action">{label}</a></div>
    </div>
    <div className="object" aria-hidden="true">
      <Suspense fallback={null}><Sculpture index={index}/></Suspense>
    </div>
    <nav className="layers" aria-label="Explore layers">{layers.map(([item],i)=>
      <button key={item} aria-pressed={i===index} onClick={()=>set(i)}><small>0{i+1}</small>{item}</button>)}</nav>
  </section>;
}

function Evidence() {
  return <>
    <section id="work">
      <div><small>{work.category}</small><h2>{work.title}</h2><p>{work.description}</p>
        <p>{work.tech.slice(0,4).join(' · ')}</p>
        <a className="action" href={work.liveUrl}>Visit project ↗</a>　<a href={work.repositoryUrl}>Source ↗</a></div>
      <img src={work.screenshots[0].src} alt={work.screenshots[0].alt} loading="lazy"/>
    </section>
    <section id="paper">
      <small>{paper.journalName} · {paper.year}</small>
      <h2>{paper.title}</h2><p>{paper.description}</p>
      <a className="action" href={'https://doi.org/'+paper.doi}>Read publication ↗</a>
    </section>
    <footer><a href="#intro">Back to top ↑</a><nav aria-label="Design previews">{Object.keys(titles).map(id=>
      <a key={id} aria-current={id===concept?'page':undefined} href={'/design-preview/'+id}>Design {id.toUpperCase()}</a>)}</nav></footer>
  </>;
}
const Hero={a:Engineered,b:Atelier,c:Process}[concept];
createRoot(document.getElementById('root')).render(<>
  <a className="skip" href="#work">Skip to work</a>
  <div id="intro"><Header/><main><Hero/><Evidence/></main></div>
</>);
