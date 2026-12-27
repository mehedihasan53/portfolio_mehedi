import test from 'node:test';
import { contactParams } from '../src/data/contactParams.js';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { actionsFor, artworkFor, detailPath, featuredProjects, researchProjects } from '../src/data/projects.js';

const read = file => readFileSync(file, 'utf8');
const domain = 'https://mehedi-hasan-emon.vercel.app/';

test('EmailJS contact fields populate the live template and preserve reply details', () => {
  const params = contactParams({
    name: ' Test Visitor ', email: ' visitor@example.org ', subject: ' Hello ', message: ' পরীক্ষা ',
  }, 'owner@example.org');
  assert.equal(params.name, 'Test Visitor');
  assert.equal(params.title, 'Hello');
  assert.equal(params.email, 'visitor@example.org');
  assert.equal(params.reply_to, params.email);
  assert.equal(params.to_email, 'owner@example.org');
  assert.equal(params.message, 'পরীক্ষা\n\nContact email: visitor@example.org');
});

test('optional subject falls back to a readable EmailJS title', () => {
  const params = contactParams({ name: 'Test', email: 'test@example.com', subject: '  ', message: 'Hello' }, 'owner@example.com');
  assert.equal(params.subject, 'Portfolio inquiry');
  assert.equal(params.title, params.subject);
});

test('selection, ordering and public evidence', () => {
  assert.deepEqual(featuredProjects.map(p => p.id), [
    'mhe-store', 'bloodconnect', 'pawmart', 'at-taysir', 'unipilot', 'accident-alert',
  ]);
  assert.deepEqual(featuredProjects.map(p => p.priority), [1, 2, 3, 4, 5, 6]);
  assert.equal(featuredProjects[0].liveUrl, 'https://mhe-store.vercel.app/');
  assert.equal(new Set(featuredProjects.map(p => p.slug)).size, featuredProjects.length);
  for (const item of featuredProjects) {
    for (const action of actionsFor(item)) assert.equal(new URL(action.href).protocol, 'https:');
    if (item.study) {
      assert.ok(item.caseStudyAvailable && (item.repositoryUrl || item.privateSource) && item.liveUrl);
      assert.ok(existsSync('dist' + artworkFor(item).src));
    }
  }
});

test('MHE Store keeps its source private and offers only the live demo', () => {
  const store = featuredProjects[0];
  assert.equal(store.privateSource, true);
  assert.equal(store.repositoryUrl, null);
  assert.deepEqual(actionsFor(store).map(action => action.href), [store.liveUrl]);
});

test('project details link to the correct public GitHub client and server', () => {
  const repos = {
    bloodconnect: ['blood-donation-client', 'blood-donation-server'],
    pawmart: ['A10_PawMart_Client', 'A10_PawMart_Server'],
  };
  for (const item of featuredProjects) {
    const links = actionsFor(item).filter(action => new URL(action.href).hostname === 'github.com');
    assert.deepEqual(links, (repos[item.id] ?? []).map((name, index) => ({
      label: index === 0 ? 'GitHub Client ↗' : 'GitHub Server ↗',
      href: 'https://github.com/mehedihasan53/' + name,
    })));
  }
});

test('private and restricted records fail closed', () => {
  const [, , , school, pilot] = featuredProjects;
  assert.equal(school.privacy, 'restricted');
  assert.deepEqual(actionsFor({ ...school, privacy: 'private' }), []);
  assert.equal(artworkFor(school).src, '/images/projects/at-taysir-home.jpg');
  assert.ok(existsSync('dist' + artworkFor(school).src));
  assert.equal(artworkFor({ ...school, screenshots: [{ src: '/other.jpg' }] }), null);
  assert.equal(artworkFor(pilot).src, '/images/projects/unipilot-home.jpg');
  assert.ok(existsSync('dist' + artworkFor(pilot).src));
  assert.equal(artworkFor({ ...pilot, screenshots: [{ src: '/other.jpg' }] }), null);
  assert.deepEqual(actionsFor({ ...pilot, liveUrl: 'https://example.org' }), []);
  assert.deepEqual(actionsFor({ ...school, liveUrl: 'https://example.org' }), []);
  for (const item of [school, pilot]) {
    assert.equal(item.repositoryUrl, null);
    assert.equal(item.study, undefined);
  }
  assert.deepEqual(actionsFor(school).map(a => a.href), ['https://at-taysir-madrasa.vercel.app/']);
  assert.deepEqual(actionsFor(pilot).map(a => a.href), ['https://unipilot-neon.vercel.app']);
});

test('research results cover each organ once and use the published model names', () => {
  const [paper] = researchProjects;
  assert.deepEqual(paper.results.map(row => row[0]).sort(), ['Breast', 'Carotid', 'Kidney', 'Liver', 'Thyroid']);
  for (const [, model, psnr, ssim] of paper.results) {
    assert.ok(paper.tech.includes(model));
    assert.match(psnr, /^\d+\.\d{3}$/);
    assert.match(ssim, /^0\.\d{4}$/);
  }
});

test('built page includes initial content, responsive images and styles before JavaScript runs', () => {
  const html = read('dist/index.html');
  assert.match(html, /<h1>Mehedi /);
  assert.match(html, /<style>[^]*?\.portrait-stage/);
  assert.doesNotMatch(html, /\/src\/assets\//);
  for (const project of featuredProjects) {
    const shot = artworkFor(project) ?? project.illustration;
    const preview = shot.src.replace(/\.jpg$/, '-800.webp');
    assert.ok(existsSync('dist' + preview));
    assert.ok(html.includes(preview + ' 800w, ' + shot.src + ' ' + shot.width + 'w'));
  }
});

test('SEO and publication data agree with the production build', () => {
  const html = read('dist/index.html');
  const graph = JSON.parse(html.split('<script type="application/ld+json">')[1].split('</script>')[0])['@graph'];
  const [person, article] = graph;
  assert.equal(person.url, domain);
  assert.ok(html.includes('property="og:url" content="' + domain + '"'));
  assert.ok(html.includes('property="og:image" content="' + domain + 'og-image.jpg"'));
  assert.ok(html.includes('name="twitter:image" content="' + domain + 'og-image.jpg"'));
  assert.equal(article.identifier, researchProjects[0].doi);
  assert.equal(article.headline, researchProjects[0].title);
  assert.deepEqual(article.author.map(a => a.name ?? person.name), researchProjects[0].authors);
  assert.ok(html.includes('rel="canonical" href="' + domain + '"'));
  assert.ok(read('dist/robots.txt').includes(domain + 'sitemap.xml'));
  assert.ok(read('dist/sitemap.xml').includes('<loc>' + domain + '</loc>'));
  for (const file of ['favicon.svg','og-image.jpg']) assert.ok(existsSync('dist/' + file));
});

test('each public detail page is discoverable without JavaScript and has its own canonical URL', () => {
  const home = read('dist/index.html');
  const sitemap = read('dist/sitemap.xml');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const pages = [...featuredProjects, ...researchProjects].filter(item => item.privacy !== 'private');
  assert.deepEqual(urls, [domain, ...pages.map(item => new URL(detailPath(item), domain).href)]);
  const titles = new Set();
  for (const item of pages) {
    const path = detailPath(item);
    const url = new URL(path, domain).href;
    const html = read('dist' + path + '.html');
    assert.ok(home.includes('href="' + path + '"'));
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.ok(html.includes('property="og:url" content="' + url + '"'));
    assert.ok(html.includes('<h1>' + item.title + '</h1>'));
    assert.doesNotMatch(html, /noindex/i);
    const graph = JSON.parse(html.split('<script type="application/ld+json">')[1].split('</script>')[0]);
    assert.equal(graph.url, url);
    titles.add(graph.name);
  }
  assert.equal(titles.size, pages.length);
});

test('published files exclude preview code, private repository links and secret patterns', () => {
  for (const file of readdirSync('dist', { recursive: true })) {
    assert.doesNotMatch(file, /design-preview|\.env|\.map$/i);
    if (!/\.(js|html|css|xml|svg)$/.test(file)) continue;
    const content = read('dist/' + file);
    assert.doesNotMatch(content, /github\.com\/mehedihasan53\/ecommerce-next/i);
    assert.ok(!/design-preview|github\.com\/mehedihasan53\/unipilot|-----BEGIN [A-Z ]*PRIVATE KEY|AKIA[A-Z0-9]{16}|ghp_[a-zA-Z0-9]{36}|sk_live_[a-zA-Z0-9]{16}/i.test(content), file);
  }
});
