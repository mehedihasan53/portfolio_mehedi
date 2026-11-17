export default function ProjectArtwork({ project }) {
  const [first, second] = project.colors;

  return (
    <svg className="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`gradient-${project.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`hsl(${first},28%,34%)`} />
          <stop offset="1" stopColor={`hsl(${second},32%,22%)`} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#gradient-${project.id})`} />
      <circle cx="270" cy="30" r="90" fill={`hsl(${first},40%,60%)`} opacity=".18" />
      <circle cx="30" cy="190" r="70" fill="hsl(28,60%,65%)" opacity=".16" />
      <g stroke="#fff" opacity=".07">
        <path d="M0 50H320M0 100H320M0 150H320M80 0V200M160 0V200M240 0V200" />
      </g>
      <rect x="52" y="40" width="216" height="120" rx="14" fill="#fff" opacity=".1" stroke="#fff" strokeOpacity=".25" />
      <text x="160" y="118" textAnchor="middle" fontSize="54">{project.emoji}</text>
    </svg>
  );
}
