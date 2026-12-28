import { useState } from 'react';
import { researchProjects, detailPath } from '../../data/projects.js';
import { heroContent } from '../../data/siteContent.js';
import { links } from '../../data/links.js';
import orcidIcon from '../../assets/images/orcid-id.png';
import Reveal from '../ui/Reveal.jsx';

const models = [
  ['EDSR', 'A residual convolutional network for single-image super-resolution.', '1707.02921'],
  ['RCAN', 'Channel attention changes how strongly the network weights different feature channels.', '1807.02758'],
  ['ESRGAN', 'An adversarial model that uses residual dense blocks to reconstruct fine textures.', '1809.00219'],
  ['Real-ESRGAN', 'An extension trained on simulated combinations of blur, noise and compression.', '2107.10833'],
  ['SwinIR', 'A transformer that shares information across shifted windows of an image.', '2108.10257'],
];

function Results({ paper }) {
  return (
    <Reveal as="figure" className="study-results">
      <table>
        <caption>Peak results by organ</caption>
        <thead>
          <tr><th scope="col">Organ</th><th scope="col">Model</th><th scope="col">PSNR (dB)</th><th scope="col">SSIM</th></tr>
        </thead>
        <tbody>
          {paper.results.map(([organ, model, psnr, ssim]) => (
            <tr key={organ}>
              <th scope="row">{organ}</th><td>{model}</td><td>{psnr}</td><td>{ssim}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>
        Each row shows the model with the highest peak PSNR and its peak SSIM.
        Averages can differ. <a href={'https://doi.org/' + paper.doi}>Tables 3–7 ↗</a>
      </figcaption>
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
      <Reveal as="h3"><a href={detailPath(paper)}>{paper.title}</a></Reveal>
      <p className="authors">{paper.authors.map((author, index) => (
        <span key={author}>
          {index > 0 && ' · '}
          {author === heroContent.name ? (
            <a className="orcid-link" href={links.orcid} target="_blank" rel="noopener noreferrer"
              title={`View ${author}’s ORCID profile`} aria-label={`${author} — ORCID profile (opens in a new tab)`}>
              <strong>{author}</strong>
              <img src={orcidIcon} width="20" height="20" alt="" />
            </a>
          ) : author}
        </span>
      ))}</p>
      <div className="spread">
        <div>
          <h4>What we found</h4>
          <p>We compared five models on 1,253 ultrasound image pairs. The strongest model depended on the organ and how we measured image quality.</p>
          <p>For breast images, ESRGAN reached the highest peak PSNR. Real-ESRGAN led on peak SSIM, while SwinIR had the highest average scores on both measures.</p>
          <h4>How we evaluated the images</h4>
          <p>PSNR measures pixel fidelity and SSIM measures structural similarity. We used Grad-XAI and SHAP to examine which image regions influenced each reconstruction.</p>
          <p>Clinical use would require external validation and review by radiologists.</p>
          <p className="doi">DOI {paper.doi}</p>
          <div className="cta">
            <a className="btn p" href={'https://doi.org/' + paper.doi}>Read Publication ↗</a>
            <button className="btn" type="button" onClick={copy}>Copy DOI</button>
          </div>
          <span role="status">{feedback}</span>
        </div>
        <div>
          <Results paper={paper} />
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
