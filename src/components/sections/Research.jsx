import { useState } from 'react';
import { researchProjects } from '../../data/projects.js';
import Reveal from '../ui/Reveal.jsx';

const models = [
  ['EDSR', 'A residual convolutional network for single-image super-resolution.', '1707.02921'],
  ['RCAN', 'Channel attention changes how strongly the network weights different feature channels.', '1807.02758'],
  ['ESRGAN', 'An adversarial model that uses residual dense blocks to reconstruct fine textures.', '1809.00219'],
  ['Real-ESRGAN', 'An extension trained on simulated combinations of blur, noise and compression.', '2107.10833'],
  ['SwinIR', 'A transformer that shares information across shifted windows of an image.', '2108.10257'],
];

function ResolutionDemo({ artwork }) {
  const [split, setSplit] = useState(42);
  return (
    <Reveal as="figure" className="research-photo">
      <div className="resolution" style={{ '--split': split + '%' }}>
        <img src={artwork.src} alt={artwork.alt} loading="lazy" width="1200" height="750" />
        <div className="soft-copy" aria-hidden="true">
          <img src={artwork.src} alt="" loading="lazy" width="1200" height="750" />
        </div>
        <span aria-hidden="true">↔</span>
        <input type="range" min="0" max="100" value={split}
          aria-label="Compare blurred and original photograph" aria-valuetext={split + '% blurred'}
          onChange={event => setSplit(Number(event.target.value))} />
      </div>
      <div className="comparison-key"><span>Blurred</span><span>Original</span></div>
      <figcaption>Drag to compare detail in an equipment photo. This illustration shows no study results.</figcaption>
    </Reveal>
  );
}

export default function Research() {
  const [paper] = researchProjects;
  const [feedback, setFeedback] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(paper.doi);
      setFeedback('DOI copied.');
    } catch {
      setFeedback('Select the DOI above and copy it manually.');
    }
  }
  return (
    <section id="research">
      <h2>Research and publication</h2>
      <div className="journal">{paper.journalName} · {paper.volumeIssuePages}</div>
      <Reveal as="h3">{paper.title}</Reveal>
      <p className="authors">{paper.authors.join(' · ')}</p>
      <div className="spread">
        <div>
          <h4>Research objective</h4>
          <p>How do five super-resolution models reconstruct detail in ultrasound images of the breast, liver, kidney, carotid and thyroid? We compared image quality and examined which parts of an input influenced the reconstruction.</p>
          <h4>Evaluation and explainability</h4>
          <p>We measured pixel-level fidelity with peak signal-to-noise ratio (PSNR) and structural similarity with SSIM. We used Grad-XAI and SHAP to examine how image regions contributed to the model outputs.</p>
          <p className="doi">DOI {paper.doi}</p>
          <div className="cta">
            <a className="btn p" href={'https://doi.org/' + paper.doi}>Read Publication ↗</a>
            <button className="btn" type="button" onClick={copy}>Copy DOI</button>
          </div>
          <span role="status">{feedback}</span>
        </div>
        <div>
          <ResolutionDemo artwork={paper.artwork} />
          <h4>Model architectures</h4>
          {models.map(([name, description, id]) => (
            <details key={name}>
              <summary>{name}</summary><p>{description}</p>
              <a href={'https://arxiv.org/abs/' + id}>{name} paper ↗</a>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
