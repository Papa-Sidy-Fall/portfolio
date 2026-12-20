import type { ConversationFollowUp } from './conversation';

type ProjectAnswer = Record<'fr' | 'en', string>;
type ProjectFacet = Exclude<ConversationFollowUp, 'links'>;

export const projectDetails: Partial<Record<string, Partial<Record<ProjectFacet, ProjectAnswer>>>> = {
  asc: {
    stack: {
      fr: 'Sur ASC Sonatel, le web utilise React, TypeScript, Vite et Tailwind CSS. L’application mobile est en Flutter et Dart. Les deux s’appuient sur une API Node.js et Express avec Prisma et PostgreSQL.',
      en: 'ASC Sonatel uses React, TypeScript, Vite, and Tailwind CSS on the web, plus Flutter and Dart on mobile. Both connect to a Node.js and Express API with Prisma and PostgreSQL.',
    },
    details: {
      fr: 'Côté web, les membres peuvent retrouver les actualités, les activités sportives, les équipes et la boutique. Côté mobile, le CV décrit notamment le profil, le podomètre, les classements et les notifications.',
      en: 'On the web, members can find club news, sports activities, teams, and the store. On mobile, the CV highlights profiles, step tracking, rankings, and notifications.',
    },
    contribution: {
      fr: 'Pendant son stage chez Sonatel, il a travaillé sur l’interface web, l’application Flutter et leur API commune, ainsi que sur les tests et le déploiement automatisé.',
      en: 'During his internship at Sonatel, he worked on the web interface, Flutter app, and their shared API, as well as testing and automated deployment.',
    },
  },
  gainde: {
    stack: {
      fr: 'La boutique Gaindé Sportif utilise Next.js, TypeScript et Tailwind CSS pour l’interface, et NestJS, Prisma et PostgreSQL pour l’API et les données.',
      en: 'The Gaindé Sportif shop uses Next.js, TypeScript, and Tailwind CSS on the frontend, with NestJS, Prisma, and PostgreSQL for its API and data.',
    },
    details: {
      fr: 'L’acheteur choisit une taille et peut personnaliser le nom, le numéro, la couleur et le placement du flocage. Un aperçu recto verso l’aide à contrôler le rendu. L’équipe gère le catalogue et les commandes dans un espace dédié.',
      en: 'Shoppers choose a size and can customize the name, number, color, and placement of the lettering. Front and back previews show the result. Staff manage the catalog and orders in a dedicated area.',
    },
    contribution: {
      fr: 'Il a développé le catalogue, le parcours de commande et l’espace de gestion, ainsi que la personnalisation des maillots avec aperçu recto verso.',
      en: 'He built the catalog, ordering flow, and admin area, along with jersey customization and front and back previews.',
    },
  },
  logistics: {
    stack: {
      fr: 'I-LOGISTICS utilise Next.js, React et TypeScript. Les animations sont réalisées avec Motion et CSS. Le formulaire de devis utilise PHP et SMTP pour l’envoi.',
      en: 'I-LOGISTICS uses Next.js, React, and TypeScript. Its animations are built with Motion and CSS, and the quote request form uses PHP and SMTP.',
    },
    details: {
      fr: 'Le site présente les prestations de transit et de fret en français et en anglais. Il propose un parcours de demande de devis et une FAQ bilingue. Les visuels animés s’adaptent à la préférence de réduction des animations.',
      en: 'The site presents freight forwarding services in French and English. It includes a quote request flow and a bilingual FAQ. The animated visuals respect reduced-motion preferences.',
    },
    contribution: {
      fr: 'Il a refondu le site, intégré ses animations et le parcours de devis, puis travaillé sur le déploiement Hostinger et le référencement technique.',
      en: 'He redesigned the site, implemented the animations and quote request flow, and worked on the Hostinger deployment and technical SEO.',
    },
  },
  blood: {
    stack: {
      fr: 'Le frontend utilise React, TypeScript et Vite. L’API REST repose sur Node.js et Express, avec Prisma comme ORM et PostgreSQL pour les données.',
      en: 'The frontend uses React, TypeScript, and Vite. The REST API runs on Node.js and Express, with Prisma as its ORM and PostgreSQL for storage.',
    },
    details: {
      fr: 'L’application réunit la prise de rendez-vous, le suivi des stocks, les campagnes, les alertes d’urgence et la messagerie. Les parcours sont adaptés aux donneurs, aux hôpitaux et au CNTS.',
      en: 'The application brings together appointment booking, inventory tracking, donation drives, emergency alerts, and messaging. It serves different workflows for donors, hospitals, and the CNTS.',
    },
    contribution: {
      fr: 'Il a conçu des interfaces pour les différents utilisateurs et les a reliées à une API qui couvre les rendez-vous, les campagnes, les dons et les stocks.',
      en: 'He designed interfaces for different users and connected them to an API covering appointments, campaigns, donations, and inventory.',
    },
  },
  busbi: {
    stack: {
      fr: 'BusBi utilise Flutter, Dart et Riverpod sur mobile, Next.js et TypeScript sur le web, et NestJS, Prisma, PostgreSQL et PostGIS côté API.',
      en: 'BusBi uses Flutter, Dart, and Riverpod on mobile, Next.js and TypeScript on the web, and NestJS, Prisma, PostgreSQL, and PostGIS for its API.',
    },
    details: {
      fr: 'Les dépôts documentent la géolocalisation, les itinéraires passagers et le suivi GPS des bus en temps réel.',
      en: 'The repositories document location features, routes for passengers, and real-time GPS tracking for buses.',
    },
  },
};
