import { links } from '../../data/links.js';

export default function Footer() {
  return (
    <footer>
      <div><img src="/favicon.svg" width="62" height="23" alt="" />© {new Date().getFullYear()} Mehedi Hasan Emon</div>
      <nav aria-label="Footer"><a href={links.github}>GitHub ↗</a><a href={links.linkedIn}>LinkedIn ↗</a><a href="#top">Back to top ↑</a></nav>
    </footer>
  );
}
