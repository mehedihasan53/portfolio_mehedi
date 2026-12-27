function project(record) {
  return {
    slug: record.id,
    caseStudyUrl: null,
    verifiedFeatures: [],
    plannedFeatures: [],
    screenshots: [],
    liveUrl: null,
    repositoryUrl: null,
    additionalRepositories: [],
    demoUrl: null,
    caseStudyAvailable: Boolean(record.study),
    ...record,
  };
}

const madrasaHomepage = 'https://at-taysir-madrasa.vercel.app/';
const uniPilotHomepage = 'https://unipilot-neon.vercel.app';

export const featuredProjects = [
  {
    id: 'mhe-store',
    priority: 1,
    focus: 'Shopping and fulfillment',
    title: 'MHE Store',
    searchTitle: 'MHE Store – Next.js E-commerce in Bangladesh',
    category: 'Full-Stack E-commerce Platform',
    privacy: 'public',
    status: 'Live',
    description: 'MHE Store lets shoppers in Bangladesh browse in Bangla or English, order without an account and pay on delivery.',
    screenshots: [{ src: '/images/projects/mhe-store-ui.jpg', width: 1440, alt: 'MHE Store homepage featuring Arc One headphones, a 3D preview option and product categories' }],
    study: {
      problem: 'Guest shoppers need to follow an order after checkout. Store staff need to see what was promised, how much to collect and where to deliver it.',
      solution: 'Each order keeps its items, totals, delivery details and status history together. Customers can track progress while staff manage fulfillment from a separate dashboard.',
      contribution: 'I built the bilingual storefront with Next.js and TypeScript, connected checkout to the Node.js API and developed the staff tools for orders and inventory.',
      challenge: 'A coupon or a change of delivery area can change the amount due at the door. The checkout applies discounts and delivery rates before saving the final total with the order.',
      engineering: [
        ['Architecture', 'Next.js renders the Bangla and English storefront. A Node.js API handles pricing, delivery and order creation. The app supports SQLite locally and PostgreSQL through Prisma.'],
        ['Order history', 'The order stores its line items, delivery details and final total. Staff can update fulfillment status while shoppers follow those changes without creating an account.'],
        ['Access control', 'Guest checkout stays open to shoppers. Staff and admin roles control access to fulfillment, inventory and store settings.'],
        ['Testing', 'Node.js tests cover order flows and provider integrations. Playwright exercises navigation, responsive layouts and touch interactions.'],
      ],
    },
    tech: ['Next.js', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Prisma', 'SQLite', 'Tailwind CSS', 'JavaScript', 'Playwright'],
    verifiedFeatures: [
      'Search by category, browse galleries and preview selected products in 3D.',
      'Track orders from checkout through delivery.',
      'Apply coupons and calculate delivery charges at guest checkout.',
      'Save favorites, review products and revisit past orders with a customer account.',
      'Register, sign in or recover account access.',
      'Manage products, inventory, orders, reports and store settings with role-based access.',
      'SMS verification, online payments, courier dispatch and customer notifications require separate provider setup.',
    ],
    liveUrl: 'https://mhe-store.vercel.app/',
    privateSource: true,
  },
  {
    id: 'bloodconnect',
    slug: 'blood-donation-platform',
    priority: 2,
    focus: 'Donor coordination',
    study: {
      problem: 'Someone looking for blood needs to narrow the search quickly. The people coordinating a request also need to know whether it is still open.',
      solution: 'BloodConnect pairs a location and blood group search with a shared request history. Each role has a dashboard for the tasks it handles.',
      contribution: 'I developed the React client and Node.js API and implemented role-based access for donors, volunteers and administrators.',
      challenge: 'The interface and API need to agree on who can change a request. Firebase token checks protect API calls while the dashboards separate the available actions.',
      engineering: [
        ['Finding a donor', 'Visitors can page through pending requests. Signed-in users can narrow their donor search by blood group, district and upazila.'],
        ['Coordinating requests', 'Donors, volunteers and administrators work from the same request history. The React dashboards expose the actions available to each role.'],
      ],
    },
    privacy: 'public',
    status: 'Live',
    title: 'Blood Donation Platform',
    searchTitle: 'BloodConnect – Blood Donor Search in Bangladesh',
    category: 'Full-Stack Healthcare Platform',
    description: 'BloodConnect connects people seeking blood in Bangladesh with registered donors and gives volunteers a shared place to track requests.',
    screenshots: [{ src: '/images/projects/bloodconnect-ui.jpg', width: 1360, alt: 'BloodConnect homepage with a donation illustration and links to register or search for donors' }],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Authentication', 'JWT'],
    verifiedFeatures: [
      'Browse pending blood requests page by page.',
      'Sign in to search for donors by blood group, district and upazila.',
      'Register a donor profile with a photo, blood group and location.',
      'Search articles by title or content and filter by topic.',
      'Explore donation statistics and community testimonials.',
      'Create, update and track requests through role-based dashboards for donors, volunteers and administrators.',
    ],
    liveUrl: 'https://snazzy-salamander-1be15f.netlify.app/',
    repositoryUrl: 'https://github.com/mehedihasan53/blood-donation-client',
    additionalRepositories: [
      { label: 'GitHub Server ↗', href: 'https://github.com/mehedihasan53/blood-donation-server' },
    ],
  },
  {
    id: 'pawmart',
    priority: 3,
    focus: 'Adoption and shopping',
    study: {
      problem: 'Adoption and shopping share a browsing experience, but the next step differs for a pet and a product.',
      solution: 'A shared catalogue leads to individual listings with adoption or order forms. Users can return to their dashboard to review activity.',
      contribution: 'I built the responsive marketplace with React and Tailwind CSS, connected it to Express and MongoDB, and implemented authentication and protected routes.',
      challenge: 'Listings, orders and administrator actions all need distinct views. Category filters narrow the catalogue while account-specific screens separate personal and administrative work.',
      engineering: [
        ['Listing flow', 'Free adoption is a catalogue filter. Opening a pet listing leads to an adoption form, while supplies follow the purchase flow.'],
        ['Account access', 'Firebase supports email and Google sign-in. Protected React routes lead to listing management and order history backed by Express and MongoDB.'],
      ],
    },
    privacy: 'public',
    status: 'Live',
    title: 'PawMart',
    searchTitle: 'PawMart – Pet Adoption and Shopping',
    category: 'Full-Stack Adoption and E-commerce Platform',
    description: 'PawMart brings pet adoption and shopping together so families can find a pet and the supplies they need in one catalogue.',
    screenshots: [{ src: '/images/projects/pawmart-ui.jpg', width: 1860, alt: 'PawMart’s dark homepage with an adoption banner and a Browse Pets button' }],
    tech: ['React', 'React Router', 'Tailwind CSS', 'Firebase Authentication', 'Node.js', 'Express.js', 'MongoDB'],
    verifiedFeatures: [
      'Search for pets, food and accessories, or filter for free adoption.',
      'Sort listings by newest first or by price in either direction.',
      'Compare prices in taka and check the location on each listing.',
      'Narrow the catalogue to items under or over ৳1,000 and see the result count.',
      'Sign in with email or Google to manage listings and review orders.',
      'Switch between light and dark themes.',
    ],
    liveUrl: 'https://animated-gingersnap-8dfbae.netlify.app/',
    repositoryUrl: 'https://github.com/mehedihasan53/A10_PawMart_Client',
    additionalRepositories: [
      { label: 'GitHub Server ↗', href: 'https://github.com/mehedihasan53/A10_PawMart_Server' },
    ],
  },
  {
    id: 'at-taysir',
    screenshots: [{ src: '/images/projects/at-taysir-home.jpg', width: 1280, alt: 'At-Taysir Hifz Madrasa’s Bengali homepage with the school emblem, admissions and class information' }],
    priority: 4,
    focus: 'Admissions and academics',
    title: 'At-Taysir Hifz Madrasa Management System',
    category: 'Educational Management System',
    status: 'Live',
    liveUrl: madrasaHomepage,
    privacy: 'restricted',
    description: 'A bilingual school website where families can explore the curriculum, plan an admissions visit and contact At-Taysir Hifz Madrasa.',
    tech: ['Next.js App Router', 'Firebase Authentication', 'Firebase Admin SDK', 'Supabase', 'Role-based authorization'],
    verifiedFeatures: [
      'Browse five departments and subjects by class from Play to Grade 5.',
      'Compare residential, non-residential and day care options, then call for admission.',
      'Switch between Bangla and English across the public site.',
      'Find the school on Google Maps and contact the director.',
      'Visit the notice board and photo gallery for school updates.',
      'Apply for a teacher or administrator account that requires approval before activation.',
      'Choose email or Google sign-in, or request a password reset.',
    ],
  },
  {
    id: 'unipilot',
    screenshots: [{ src: '/images/projects/unipilot-home.jpg', width: 1536, alt: 'UniPilot’s Bengali dashboard with a Berlin skyline, application totals and a university or programme search field' }],
    priority: 5,
    focus: 'German master’s applications',
    title: 'UniPilot',
    searchTitle: 'UniPilot – German University Application Tracker',
    category: 'University application tracker',
    privacy: 'restricted',
    liveUrl: uniPilotHomepage,
    status: 'Live',
    description: 'UniPilot brings master’s applications to German universities into one read-only dashboard. Applicants can see which programmes are awaiting evaluation and where decisions have arrived.',
    tech: [],
    verifiedFeatures: [
      'Search by university or programme name.',
      'Filter applications by pending evaluations, offers or rejections.',
      'See totals for all four views and a count of matching applications above the list.',
      'Check each university, programme and submission status side by side.',
      'Read the dashboard in Bangla while keeping programme names and status labels in English.',
    ],
  },
  {
    id: 'accident-alert',
    illustration: { src: '/images/projects/accident-alert.jpg', width: 1200, alt: 'Illustrative sensor wiring, not the original team prototype' },
    priority: 6,
    focus: 'Emergency alerts',
    privacy: 'public',
    title: 'Accident Alert Detection System',
    category: 'Embedded Systems and IoT',
    status: 'Academic prototype',
    description: 'Our accident detection and emergency notification prototype won first place in the System Analysis and Design course at City University.',
    tech: ['Arduino Uno', 'Accident detection sensors', 'GPS'],
    verifiedFeatures: ['Accident detection and GPS location tracking', 'Alcohol detection', 'Emergency SMS alerts and calls'],
    scope: ['Vehicle ignition interlock concept'],
  },
].map(project).sort((a, b) => a.priority - b.priority);

export const researchProjects = [
  {
    id: 'ultrasound-research',
    slug: 'ultrasound-super-resolution',
    title: 'Explainable Deep Learning-Based Super-Resolution for Multi-Organ Ultrasound Image Enhancement',
    category: 'research',
    privacy: 'public',
    year: 2026,
    // Tables 3–7. Both peak metrics belong to the model selected by peak PSNR.
    results: [
      ['Kidney', 'SwinIR', '34.539', '0.9364'],
      ['Liver', 'ESRGAN', '35.563', '0.9380'],
      ['Breast', 'ESRGAN', '32.103', '0.9017'],
      ['Carotid', 'Real-ESRGAN', '39.464', '0.9694'],
      ['Thyroid', 'Real-ESRGAN', '38.508', '0.9565'],
    ],
    description: 'We compared five deep learning models for medical image super-resolution across breast, liver, kidney, carotid and thyroid ultrasound images. We measured image quality with PSNR and SSIM and used Grad-XAI and SHAP to examine how the models enhanced the images.',
    tech: ['EDSR', 'RCAN', 'ESRGAN', 'Real-ESRGAN', 'SwinIR', 'Explainable AI'],
    authors: ['Md. Sajib Miah', 'Mehedi Hasan Emon', 'Rakibul Hasan', 'Sraboni Ghosh Joya'],
    journalName: 'Open Journal of Radiology',
    volumeIssuePages: 'Volume 16, Issue 4 (2026), pp. 197–220',
    doi: '10.4236/ojrad.2026.164021',
  },
];

export function detailPath(item) {
  return '/' + (item.doi ? 'research' : 'projects') + '/' + item.slug;
}

export function artworkFor(item) {
  if (item.privacy === 'restricted' && ['at-taysir', 'unipilot'].includes(item.id)) {
    return item.screenshots?.[0]?.src === `/images/projects/${item.id}-home.jpg` ? item.screenshots[0] : null;
  }
  if (item.privacy !== 'public') return null;
  return item.screenshots?.[0] ?? item.artwork;
}

export function actionsFor(item) {
  if (item.id === 'at-taysir') {
    return item.privacy === 'restricted' && item.liveUrl === madrasaHomepage ? [{ label: 'Visit At-Taysir ↗', href: madrasaHomepage }] : [];
  }
  if (item.id === 'unipilot') {
    return item.privacy === 'restricted' && item.liveUrl === uniPilotHomepage ? [{ label: 'Visit UniPilot ↗', href: uniPilotHomepage }] : [];
  }
  if (item.privacy !== 'public') return [];
  if (item.doi) return [{ label: 'Read Publication', href: 'https://doi.org/' + item.doi }];
  return [
    { label: 'Live demo ↗', href: item.liveUrl },
    { label: item.additionalRepositories.length ? 'GitHub Client ↗' : 'Source code ↗', href: item.repositoryUrl },
    ...item.additionalRepositories,
    { label: 'Watch demo ↗', href: item.demoUrl },
    { label: 'Case study ↗', href: item.caseStudyAvailable && item.caseStudyUrl },
  ].filter(({ href }) => href && /^https?:\/\//.test(href));
}
