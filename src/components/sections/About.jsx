import Reveal from '../ui/Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="spread">
      <div>
        <h2>About me</h2>
        <Reveal as="p" className="statement">I’m a software engineer from Bangladesh. I build web applications and study how AI can improve medical images.</Reveal>
      </div>
      <div>
        <p>I studied Computer Science and Engineering at City University, where I majored in software engineering. Competitive programming taught me to break a problem into smaller steps. I put that into practice in C++ at the 2024 ICPC Asia Dhaka Preliminary Contest.</p>
        <p>At Digitex Crew, I built reusable React components for education and e-commerce, connected them to REST APIs and worked on testing and deployment.</p>
        <p>My full-stack projects use Node.js, Express and MongoDB. In my research, I worked with three co-authors to compare five deep learning models for ultrasound enhancement and examine how they reconstruct detail.</p>
        <a className="text-link" href="#research">Read about my research ↓</a>
      </div>
    </section>
  );
}
