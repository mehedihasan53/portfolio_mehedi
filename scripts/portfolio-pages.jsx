import { renderToStaticMarkup } from 'react-dom/server';
import { actionsFor, artworkFor, detailPath, featuredProjects, researchProjects } from '../src/data/projects.js';
import styles from './portfolio-pages.css?raw';

const origin = 'https://mehedi-hasan-emon.vercel.app';
const name = 'Mehedi Hasan Emon';
const pages = [...featuredProjects, ...researchProjects].filter(item =>
  item.privacy === 'public' || (item.privacy === 'restricted' && artworkFor(item) && actionsFor(item).length)
);

function ResearchNotes({ paper }) {
  return <>
    <p>{paper.authors.join(' · ')}</p>
    <p>{paper.journalName} · {paper.volumeIssuePages} · DOI {paper.doi}</p>
    <h2>Which model reconstructed the most detail?</h2>
    <p>Across 1,253 pairs of ultrasound images, the answer depended on the organ and the metric. Peak signal-to-noise ratio (PSNR) measures pixel fidelity. Structural similarity (SSIM) compares patterns of brightness, contrast and structure.</p>
    <table>
      <caption>Model with the highest peak PSNR for each organ and its peak SSIM</caption>
      <thead><tr>{['Organ', 'Model', 'PSNR (dB)', 'SSIM'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{paper.results.map(([organ, model, psnr, ssim]) => (
        <tr key={organ}><th scope="row">{organ}</th><td>{model}</td><td>{psnr}</td><td>{ssim}</td></tr>
      ))}</tbody>
    </table>
    <h2>Why peak scores can be misleading</h2>
    <p>On the carotid images, Real-ESRGAN reached the highest peak PSNR. SwinIR led on average, with 37.767 dB PSNR and 0.9544 SSIM. Choosing a model by its best result alone would miss that difference.</p>
    <p>Grad-XAI and SHAP helped us inspect which regions influenced the output. These measurements do not establish diagnostic accuracy. Clinical use would require independent validation and radiologist review.</p>
    <a href={'https://doi.org/' + paper.doi}>Read the paper and tables 3–7 ↗</a>
  </>;
}

function ProjectNotes({ item, image }) {
  const { study } = item;
  return <>
    <figure>
      <img src={image.src} alt={image.alt} width={image.width} />
      {item.illustration && <figcaption>Illustrative hardware · Original prototype photo unavailable</figcaption>}
    </figure>
    {study && <>
      <h2>The problem</h2><p>{study.problem}</p>
      <h2>What I built</h2><p>{study.contribution}</p><p>{study.solution}</p>
      <h2>Engineering decisions</h2><p>{study.challenge}</p>
      {study.engineering?.map(([label, copy]) => <p key={label}><strong>{label}.</strong> {copy}</p>)}
    </>}
    <h2>Key features</h2>
    <ul>{item.verifiedFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul>
    {item.scope && <p>Design scope · {item.scope.join(', ')}</p>}
    {item.tech.length > 0 && <><h2>Technology</h2><p>{item.tech.join(' · ')}</p></>}
  </>;
}

function DetailPage({ item }) {
  const research = Boolean(item.doi);
  const url = origin + detailPath(item);
  const image = artworkFor(item) ?? item.illustration;
  const cover = origin + (image?.src ?? '/og-image.jpg');
  const title = (research ? 'Ultrasound Super-Resolution Research' : item.searchTitle ?? item.title) + ' | ' + name;
  const description = research
    ? 'Mehedi Hasan Emon and co-authors compare five deep learning models across 1,253 ultrasound image pairs. Explore PSNR and SSIM results by organ.'
    : item.description;
  const section = research ? 'Research' : 'Projects';
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebPage', url, name: title, description,
    isPartOf: { '@id': origin + '/#website' },
    author: { '@type': 'Person', name, url: origin + '/', '@id': origin + '/#person' },
    about: research
      ? { '@type': 'ScholarlyArticle', headline: item.title, url: 'https://doi.org/' + item.doi, identifier: item.doi }
      : { '@type': 'CreativeWork', name: item.title, image: cover, description, url: item.liveUrl || url },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [name, item.title].map((label, i) =>
      ({ '@type': 'ListItem', position: i + 1, name: label, item: i ? url : origin + '/' })) },
  };
  return <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/favicon.svg" />
      <meta property="og:site_name" content={name} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={cover} />
      <meta property="og:image:alt" content={image?.alt ?? name} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
      <style>{styles}</style>
    </head>
    <body>
      <header><a href="/"><img src="/favicon.svg" alt={name} width="82" height="30" /></a><a href="/#contact">Contact →</a></header>
      <main>
        <nav aria-label="Breadcrumb"><a href="/">{name}</a> / <a href={'/#' + section.toLowerCase()}>{section}</a></nav>
        <article>
          <small>{research ? 'Research · ' + item.year : item.category}</small>
          <h1>{item.title}</h1>
          <p className="lead">{description}</p>
          <div className="actions">
            {actionsFor(item).map(action => <a key={action.href} href={action.href}>{action.label}</a>)}
            {item.privateSource && <span>Source Code Private 🔒</span>}
          </div>
          {research ? <ResearchNotes paper={item} /> : <ProjectNotes item={item} image={image} />}
        </article>
      </main>
      <footer><a href="/#projects">← Selected projects</a><a href="/#about">About {name}</a></footer>
    </body>
  </html>;
}

export function portfolioPages() {
  const paths = ['/', ...pages.map(detailPath)];
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + paths.map(path => '  <url><loc>' + origin + path + '</loc></url>').join('\n') + '\n</urlset>\n';
  return new Map([
    ['/sitemap.xml', sitemap],
    ...pages.map(item => [detailPath(item), '<!doctype html>' + renderToStaticMarkup(<DetailPage item={item} />)]),
  ]);
}
