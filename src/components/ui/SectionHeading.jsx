import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title }) {
  return (
    <>
      <div className="eyebrow">{eyebrow}</div>
      <Reveal as="h2">{title}</Reveal>
    </>
  );
}
