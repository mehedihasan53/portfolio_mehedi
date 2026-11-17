import { links } from './links.js';

export const labels = {
  mainNavigation: 'Main navigation',
  introduction: 'Introduction',
  toggleTheme: 'Toggle light and dark theme',
  themeIcon: '🌓',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  menuOpenIcon: '☰',
  menuCloseIcon: '✕',
  closeIcon: '✕',
  skipToContent: 'Skip to content',
  scrollProgress: 'Page scroll progress',
  projectDetails: 'Project details',
  closeProject: 'Close project details',
  openProject: (title) => `Open details for ${title}`,
  viewDetails: 'View details →',
  liveDemoText: 'Live demo ↗',
  sourceCodeText: 'Source code ↗',
  githubProfileText: 'GitHub profile ↗',
  copyEmail: 'Copy email',
  copySuccess: 'Copied ✓',
  copyFallback: 'Select and copy the email address above.',
  basedIn: '📍 Based in',
  openTo: '💼 Open to',
  coreStack: '⚡ Core stack',
  hardware: 'Hardware',
  research: 'Research',
  webApp: 'Web app',
};

export const heroContent = {
  sectionLabel: labels.introduction,
  badge: 'Available for work',
  headline: ['MERN developer building ', 'clean, modern', ' web applications.'],
  introduction: 'I’m Mehedi Hasan Emon, a software engineer who takes products from interface to API: responsive React front ends, Node.js and MongoDB back ends, and the small details that make an app feel effortless to use.',
  portraitAlt: 'Portrait of Mehedi Hasan Emon',
  quickFacts: [
    { label: labels.basedIn, value: 'Bangladesh' },
    { label: labels.openTo, value: 'Junior SE · React · MERN roles' },
    { label: labels.coreStack, value: 'React · Node.js · MongoDB' },
  ],
  actions: [
    { label: 'View projects →', href: '#projects', primary: true },
    { label: '⬇ Download Resume', href: links.resume.download },
    { label: 'GitHub', href: links.github },
  ],
  stats: [
    { value: '20', label: 'Projects built' },
    { value: '3+', label: 'Years in industry' },
    { value: '1', label: 'Research paper' },
    { value: 'ICPC', label: 'Contest participant, 2024' },
  ],
};

export const sectionHeadings = {
  projects: { eyebrow: 'Projects', title: 'Selected work.' },
  research: { eyebrow: 'PUBLICATIONS', title: 'Published research.' },
  contact: { eyebrow: 'Contact', title: 'Let’s build something useful.' },
};

export const aboutContent = {
  eyebrow: 'About',
  title: 'Curious, creative and persistent.',
  journey: {
    title: 'My journey',
    paragraphs: [
      'I’m a MERN stack developer who loves building clean, modern web applications. I graduated in Computer Science and Engineering from City University, where I built a solid foundation in software development, algorithms and system design.',
      'My coding journey started from zero on Programming Hero. Inspired by the developers I learned alongside, I kept building, focusing on React and full-stack development, and gradually turned that learning into real projects: responsive, user-friendly interfaces backed by clean, maintainable code.',
      'Open to Junior Software Engineer, React, Frontend, MERN and Junior Full-Stack roles.',
    ],
  },
  highlights: [
    {
      title: 'What drives me',
      description: 'I enjoy work that challenges me creatively and technically, from designing an interactive front end to tuning performance or wiring up backend features. Seeing someone use something I built, and watching it just work, is what keeps me going.',
    },
    {
      title: 'Beyond the code',
      description: 'I love to travel and explore. New places and cultures spark fresh ideas for my projects and help me think outside the box.',
    },
  ],
  values: [
    { icon: '🔎', title: 'Curious', description: 'Open-minded about every challenge and always exploring something new.' },
    { icon: '🎨', title: 'Creative', description: 'Looking for fresh angles on interfaces, often inspired by the world around me.' },
    { icon: '🛠️', title: 'Persistent', description: 'A problem-solving attitude that keeps going until it works.' },
  ],
};

export const cvContent = {
  eyebrow: 'CV & Resume',
  title: 'The full story, on paper.',
  documents: [
    {
      icon: '📄',
      title: 'Curriculum Vitae',
      description: 'Education, skills, projects, certifications and awards in one document (PDF).',
      actions: [
        { label: 'View ↗', href: links.cv.view, primary: true },
        { label: '⬇ Download', href: links.cv.download },
      ],
    },
    {
      icon: '🧑‍💻',
      title: 'Full-Stack Resume',
      description: 'A one-glance resume for MERN and full-stack roles (PDF).',
      actions: [
        { label: 'View ↗', href: links.resume.view, primary: true },
        { label: '⬇ Download', href: links.resume.download },
      ],
    },
  ],
};

export const contactContent = {
  description: 'I’m open to junior full-stack, React and frontend roles. Email is the fastest way to reach me.',
  email: links.email,
  actions: [
    { label: `✉ ${links.email}`, href: `mailto:${links.email}`, primary: true },
    { label: '⬇ Resume', href: links.resume.download },
    { label: labels.copyEmail, action: 'copy' },
    { label: 'LinkedIn ↗', href: links.linkedIn },
    { label: 'GitHub ↗', href: links.github },
  ],
};

export const footerText = '© 2026 Mehedi Hasan Emon · Designed and built with care';
