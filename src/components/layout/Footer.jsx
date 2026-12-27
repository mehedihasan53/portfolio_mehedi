import { links } from '../../data/links.js';

export default function Footer() {
  return (
    <footer>
      <div>
        <img src="/favicon.svg" width="62" height="23" alt="" />
        <span>© {new Date().getFullYear()} Mehedi Hasan Emon<small>Software Engineer · Bangladesh</small></span>
      </div>
      <nav aria-label="Footer">
        <a href={links.github}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 22v-4c-4 1-4-2-6-2m12 6v-4c0-1-.3-1.8-1-2.2C18 15.3 21 14 21 9c0-1.4-.5-2.7-1.5-3.7.3-1 .3-2.3-.1-3.3-1.4 0-2.8.6-4 1.4a13 13 0 0 0-6.8 0C7.4 2.6 6 2 4.6 2c-.4 1-.4 2.3-.1 3.3A5.2 5.2 0 0 0 3 9c0 5 3 6.3 7 6.8-.7.4-1 1.2-1 2.2"/>
          </svg>GitHub
        </a>
        <a href={links.linkedIn}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="4"/>
            <path d="M7 10v7m0-11v.4M11 10v7m0-4a3 3 0 0 1 6 0v4"/>
          </svg>LinkedIn
        </a>
        <a href="#top" className="back-top" aria-label="Back to top" title="Back to top">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
        </a>
      </nav>
    </footer>
  );
}
