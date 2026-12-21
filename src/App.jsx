import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollProgress from './components/layout/ScrollProgress.jsx';
import About from './components/sections/About.jsx';
import Contact from './components/sections/Contact.jsx';
import CvResume from './components/sections/CvResume.jsx';
import Education from './components/sections/Education.jsx';
import Experience from './components/sections/Experience.jsx';
import Hero from './components/sections/Hero.jsx';
import Projects from './components/sections/Projects.jsx';
import Research from './components/sections/Research.jsx';
import Skills from './components/sections/Skills.jsx';
import { labels } from './data/siteContent.js';

export default function App() {
  return (
    <>
      <a className="skip" href="#top">{labels.skipToContent}</a>
      <ScrollProgress />
      <Navbar />
      <main className="wrap" id="top" tabIndex="-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Education />
        <CvResume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
