import type fr from './fr';

export default {
  meta: {
    title: 'Papa Sidy Fall · Full-stack web & mobile developer',
    description: 'Portfolio of Papa Sidy Fall, a full-stack developer based in Dakar. Explore ASC Sonatel, Gaindé Sportif, I-LOGISTICS, Blood Donation, and download his CV.',
  },
  nav: {
    skip: 'Skip to content',
    home: 'Papa Sidy Fall, home',
    label: 'Main navigation',
    projects: 'Projects',
    about: 'About',
    skills: 'Skills',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    changeLanguage: 'Switch to French',
    download: 'Download CV',
  },
  hero: {
    role: 'Full-stack web & mobile developer',
    description: 'I design and build web and mobile applications, from the interface to the API. My projects range from e-commerce to community platforms and B2B websites.',
    projects: 'Explore my projects',
    portrait: 'Portrait of Papa Sidy Fall',
    location: 'Dakar, Senegal',
  },
  work: {
    heading: 'Selected projects',
    introduction: 'Sports communities, e-commerce, logistics, and healthcare.',
    technologies: 'Technologies used for {{title}}',
    visit: 'Visit website',
    visitLabel: 'Visit the {{title}} website (opens in a new tab)',
    other: 'Other projects',
    githubLabel: '{{title}} on GitHub (opens in a new tab)',
  },
  featured: {
    'asc-sonatel': {
      title: 'ASC Sonatel',
      category: 'Community platform',
      description: 'A place for members to follow club news, find sports and cultural activities, and connect with one another. The platform also includes an online shop and an admin area.',
      imageAlt: 'ASC Sonatel homepage',
    },
    'gainde-sportif': {
      title: 'Gaindé Sportif',
      category: 'Online shop · PWA',
      description: 'A sports jersey shop with a product catalog, custom names and numbers, and order tracking. Staff manage products and inventory in a dedicated admin area.',
      imageAlt: 'Gaindé Sportif homepage in green and gold',
    },
    'i-logistics': {
      title: 'I-LOGISTICS',
      category: 'B2B website · Logistics',
      description: 'A bilingual website for a freight forwarding and transport company in Dakar. It presents freight and customs clearance services, with a quote request form and an interactive FAQ.',
      imageAlt: 'I-LOGISTICS website homepage',
    },
    'don-de-sang': {
      title: 'Blood Donation',
      category: 'Web application · Healthcare',
      description: 'An application designed to coordinate donations among donors, hospitals, and Senegal’s National Blood Transfusion Center (CNTS). It supports appointment booking, donation drives, urgent requests, and blood inventory tracking.',
      imageAlt: 'Blood Donation application homepage',
    },
  },
  otherProjects: {
    payroll: {
      title: 'Payroll Management Application',
      description: 'Employee, attendance, and payroll management with payslip generation.',
    },
    rentals: {
      title: 'Property Rental Platform',
      description: 'Search and post listings, request viewings, and exchange messages.',
    },
    ompay: {
      title: 'OmPay',
      description: 'A mobile payment app with transfers, merchant payments, and SMS verification.',
    },
    photol: {
      title: 'Photol Diaye',
      description: 'A marketplace with product listings and built-in messaging.',
    },
    tasks: {
      title: 'Task Management',
      description: 'Task tracking with attachments and real-time notifications.',
    },
    cargo: {
      title: 'GP du Monde',
      description: 'Create and track sea, air, and road shipments.',
    },
    sunuwhats: {
      title: 'SunuWhats',
      description: 'Direct and group messaging with media sharing.',
    },
    maxitsa: {
      title: 'MAXITSA',
      description: 'Bank account management and transaction history.',
    },
    banking: {
      title: 'Banking API',
      description: 'A Laravel REST API for account management, with authentication, filtering, and pagination.',
    },
    learners: {
      title: 'Learner Management',
      description: 'Learner progress tracking and role-based access control.',
    },
  },
  about: {
    background: 'I’m a developer based in Dakar. I work on business applications and public-facing websites, with equal attention to the user journey and the design of APIs and data models.',
    experience: 'I’ve worked on community platforms, online retail, and logistics, from designing the interface through to deployment.',
    education: 'Education',
    masters: 'Master’s in Full-Stack Development (Year 2)',
    training: 'Web and mobile development',
    bachelors: 'Bachelor’s in Computer Science',
    languages: 'Languages',
    languageLevels: 'French (fluent) · English (intermediate) · Wolof (native)',
  },
  skills: {
    web: 'Web interfaces',
    data: 'APIs and data',
    mobile: 'Mobile',
    delivery: 'Software delivery',
    rest: 'REST API integration',
    ci: 'Continuous integration',
  },
  contact: {
    headingStart: 'Let’s talk about',
    headingEnd: 'your project',
    description: 'Get in touch about freelance work, job opportunities, or collaborations.',
    form: 'Write a message',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    openMail: 'Open my email app',
    draftInfo: 'This form prepares a draft in your email app.',
    draftReady: 'You can send the draft from your email app.',
    greeting: 'Hello Papa Sidy Fall,',
    draftName: 'Name: {{name}}',
    draftEmail: 'Email: {{email}}',
  },
  footer: {
    backToTop: 'Back to top',
  },
  notFound: {
    title: 'Page not found',
    back: 'Back to the portfolio',
  },
} satisfies typeof fr;
