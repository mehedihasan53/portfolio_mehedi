import { links } from './links.js';
import { researchProjects } from './projects.js';

export const labels = {
  mainNavigation: 'Main navigation',
  introduction: 'Introduction',
  themeToLight: 'Dark theme is on. Switch to light theme',
  themeToDark: 'Light theme is on. Switch to dark theme',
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
  name: 'Mehedi Hasan Emon',
  role: 'Software Engineer',
  introduction: 'I build full-stack applications with React and Node.js. My research explores how deep learning can improve ultrasound images.',
  portraitAlt: 'Portrait of Mehedi Hasan Emon',
  quickFacts: [
    { label: labels.basedIn, value: 'Bangladesh' },
    { label: labels.openTo, value: 'Software engineering and full-stack roles' },
    { label: labels.coreStack, value: 'React · Node.js · MongoDB' },
  ],
  actions: [
    { label: 'Selected work ↓', href: '#projects', primary: true },
    { label: 'Resume ↗', href: links.resume.view },
  ],
  stats: [
    { value: '20+', label: 'Projects on GitHub', href: links.github + '?tab=repositories' },
    { value: '3+', label: 'Years professional experience' },
    { value: String(researchProjects.length), label: 'Research publications' },
    { value: 'ICPC', label: 'Contest participant, 2024' },
  ],
};

export const sectionHeadings = {
  projects: { eyebrow: 'Projects', title: 'Selected work.' },
  research: { eyebrow: 'Open Journal of Radiology', title: 'Research and Publication' },
  contact: { eyebrow: 'Contact', title: 'Get in touch' },
};

export const contactContent = {
  description: 'I welcome software engineering opportunities, client projects and research collaborations. Email is the fastest way to reach me.',
  email: links.email,
  form: {
    formLabel: 'Contact form',
    nameLabel: 'Full name',
    emailLabel: 'Email address',
    subjectLabel: 'Subject',
    messageLabel: 'Message',
    submitLabel: 'Send message',
    sendingLabel: 'Sending…',
    validationError: 'Please correct the highlighted fields.',
    configurationError: 'The contact form is not configured yet. Please email me directly instead.',
    successMessage: 'Thanks for your message. I’ll get back to you soon.',
    sendError: 'Your message could not be sent. Please try again or email me directly.',
  },
  actions: [
    { label: `${links.email}`, href: `mailto:${links.email}`, primary: true },
    { label: 'Resume ↓', href: links.resume.download },
    { label: labels.copyEmail, action: 'copy' },
    { label: 'LinkedIn ↗', href: links.linkedIn },
    { label: 'GitHub ↗', href: links.github },
  ],
};

export const footerText = (year) => `© ${year} Mehedi Hasan Emon · Designed and built with care`;
