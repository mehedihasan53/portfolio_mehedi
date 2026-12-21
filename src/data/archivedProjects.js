// Retained outside the primary portfolio.
export const archivedProjects = [
  {
    id: 'nextshop',
    title: 'NextShop',
    category: 'web',
    coverImage: '/images/projects/nextshop-ui.jpg',
    coverAlt: 'NextShop mobile storefront homepage for smart gadgets',
    description: 'A responsive smart-gadget storefront with product browsing, detailed item pages, and credential-based sign-in.',
    features: [
      'Responsive landing page with service and feature sections, testimonials, bundle deals, and an FAQ accordion',
      'Product catalog and detailed item pages backed by JSON data',
      'NextAuth credentials sign-in with JWT sessions and protected item-detail routes',
      'Validated contact form with EmailJS',
      'Optional Express API for creating catalog items',
    ],
    tech: ['JavaScript', 'Next.js 16', 'React 19', 'NextAuth.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'EmailJS'],
    liveLink: 'https://next-shop-project-final.vercel.app/',
    codeLink: 'https://github.com/mehedihasan53/NextShop_project',
  },
  {
    id: 'book-store',
    title: 'Book Store',
    category: 'web',
    coverImage: '/images/projects/bookstore-ui.jpg',
    coverAlt: 'Book Store mobile homepage inviting readers to explore the catalogue',
    description: 'A responsive book catalog for exploring titles, reading reviews, and keeping track of books to read.',
    features: [
      'Browse books with author, category, year, tags, and ratings',
      'View book reviews and publication details',
      'Save read books to local storage with duplicate detection',
      'Sort the reading list by page count or rating',
    ],
    tech: ['JavaScript', 'React 19', 'React Router', 'Tailwind CSS', 'DaisyUI', 'React Tabs', 'SweetAlert2', 'React Icons'],
    liveLink: 'https://glowing-marzipan-88af53.netlify.app/',
    codeLink: 'https://github.com/mehedihasan53/Book-store-project',
  },
];
