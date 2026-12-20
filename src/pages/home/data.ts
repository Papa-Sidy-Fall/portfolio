export const profile = {
  email: 'papasidyfall03@gmail.com',
  phone: '+221775943708',
  phoneLabel: '+221 77 594 37 08',
  github: 'https://github.com/Papa-Sidy-Fall',
  linkedin: 'https://www.linkedin.com/in/papa-sidy-fall-8a1047223/',
};

export const projectLinks = {
  'asc-sonatel': 'https://ascsonatel.com/',
  'gainde-sportif': 'https://gaindesportif.com/',
  'i-logistics': 'https://logistics-senegal.com/',
  'don-de-sang': 'https://frontdondesang.vercel.app/',
};

export const featuredProjects = [
  {
    slug: 'asc-sonatel',
    technologies: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL'],
    link: projectLinks['asc-sonatel'],
  },
  {
    slug: 'gainde-sportif',
    technologies: ['Next.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
    link: projectLinks['gainde-sportif'],
  },
  {
    slug: 'i-logistics',
    technologies: ['Next.js', 'TypeScript', 'Motion', 'PHP'],
    link: projectLinks['i-logistics'],
  },
  {
    slug: 'don-de-sang',
    technologies: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    link: projectLinks['don-de-sang'],
  },
] as const;

export const otherProjects = [
  { key: 'payroll', repository: 'Gestion-salariale' },
  { key: 'rentals', repository: 'frontendLocationDeMaison' },
  { key: 'ompay', repository: 'ompay-api-avec-dart' },
  { key: 'photol', repository: 'photol-diaye' },
  { key: 'tasks', repository: 'projet-todo-avecAPIFRONT' },
  { key: 'cargo', repository: 'GP-du-Monde' },
  { key: 'sunuwhats', repository: 'SunuWhats' },
  { key: 'maxitsa', repository: 'MAXITSA' },
  { key: 'banking', repository: 'api-bancaire' },
  { key: 'learners', repository: 'ges_apprenant' },
] as const;
