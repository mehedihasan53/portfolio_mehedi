import { artworkFor } from '../../data/projects.js';

export default function ProjectArtwork({ project }) {
  const image = artworkFor(project);
  if (!image) return null;
  return (
    <img
      className="art"
      src={image.src}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      style={{ objectFit: 'cover', aspectRatio: 'auto 8 / 5' }}
    />
  );
}
