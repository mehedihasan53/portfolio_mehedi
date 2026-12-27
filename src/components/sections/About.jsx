import Reveal from '../ui/Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="spread">
      <div>
        <h2>About me</h2>
        <Reveal as="p" className="statement">I like working on both sides of a product, from the interface people use to the data behind it.</Reveal>
      </div>
      <div>
        <p>Competitive programming taught me to break complex problems into smaller steps. I use that approach when building software for e-commerce, education and healthcare.</p>
        <p>In MHE Store, for example, shoppers can track an order without creating an account. I connected guest checkout to the order records that staff use to manage deliveries.</p>
        <a className="text-link" href="#research">Read about my research ↓</a>
      </div>
    </section>
  );
}
