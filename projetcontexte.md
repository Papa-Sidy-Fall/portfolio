# Portfolio de Papa Sidy Fall

## Objectif

Présenter les réalisations, les compétences et le parcours de Papa Sidy Fall, développeur full-stack web et mobile à Dakar. Le site donne accès aux projets publics, au CV et aux coordonnées professionnelles.

L’ordre de présentation est commun au portfolio et au CV.

1. [ASC Sonatel](https://ascsonatel.com/) — plateforme communautaire avec actualités, activités, boutique et espace de gestion.
2. [Gaindé Sportif](https://gaindesportif.com/) — boutique de maillots avec catalogue, personnalisation du flocage, suivi des commandes, administration et PWA. L’application utilise Next.js, TypeScript, NestJS, Prisma et PostgreSQL.
3. [I-LOGISTICS](https://logistics-senegal.com/) — site B2B de transit et de fret en français et en anglais, avec animations Motion, formulaire de devis et FAQ bilingue. Le site utilise Next.js, TypeScript, Motion et PHP.
4. [Don de sang](https://frontdondesang.vercel.app/) — application de coordination avec rendez-vous, campagnes, urgences et suivi des stocks.

L’application de gestion salariale et la plateforme de location immobilière figurent dans « Autres réalisations ». Les descriptions de Gaindé Sportif et d’I-LOGISTICS ont été vérifiées à partir de leurs pages publiques et des documents de contexte dans les dossiers locaux `Projet Gaindesportif` et `logistique-senegal`.

## Structure et conception

- `src/pages/home/data.ts` contient les projets, leurs liens et les coordonnées du portfolio. Les captures sont associées aux projets par leur identifiant dans `public/projects/`, avec l’extension WebP.
- Les captures montrent les sites publics. La carte Gaindé Sportif présente la page d’accueil du club, et son lien ouvre le domaine principal, qui redirige vers la boutique.
- `src/index.css` rassemble les styles adaptatifs, les animations d’apparition et la perspective CSS 3D. Le portrait et les aperçus répondent au pointeur sur les appareils compatibles. Ils restent statiques quand la réduction des animations est activée.
- Le formulaire de contact prépare un brouillon dans le logiciel de messagerie du visiteur. Le visiteur envoie le message depuis ce logiciel.
- `cv/index.html` est la source HTML de consultation et d’impression. Le PDF A4 balisé utilise une colonne et du texte sélectionnable. Les liens sont cliquables. La version web du CV et son PDF sont inclus dans le build Vite, avec un chemin stable à `/cv/CV_Papa_Sidy_Fall_Developpeur_Web.pdf`.

## Développement local

Utiliser Node.js 22 et le fichier de verrouillage des dépendances.

```bash
npm ci
npm run dev
npm run lint
npm run type-check
npm run build
npm run preview
```

Les sources React et TypeScript sont compilées par Vite dans `out/`. Vercel exécute ce même build depuis le dépôt. Le build local est régénéré après chaque modification des sources ou du PDF.

Pour modifier le CV, mettre à jour `cv/index.html`, puis imprimer le document A4 depuis Chrome avec les en-têtes et pieds de page du navigateur désactivés. Enregistrer le résultat dans `cv/CV_Papa_Sidy_Fall_Developpeur_Web.pdf`. Vérifier ensuite le document et l’ordre du texte extrait.

```bash
pdfinfo cv/CV_Papa_Sidy_Fall_Developpeur_Web.pdf
pdftotext cv/CV_Papa_Sidy_Fall_Developpeur_Web.pdf -
```

## Vérifications du 20 décembre 2026

- Les quatre sites liés ont répondu en HTTPS. Les quatre captures ont chargé dans Chrome.
- Le build de production local, ESLint et TypeScript ont passé leurs vérifications.
- Chrome a été testé de 320 à 1 440 px. Les contrôles couvraient la navigation tactile et clavier, les ancres, « Autres réalisations », la réduction des animations et le formulaire en mode brouillon.
- Axe n’a signalé aucune violation automatique WCAG A ou AA dans les vues testées à 390 et 1 440 px.
- Le téléchargement du CV depuis le build local correspond au fichier du dossier `cv`. Le PDF comporte deux pages A4 et l’extraction du texte respecte l’ordre des projets et des autres réalisations.

La branche de publication est `main`. La version publique se vérifie sur [le portfolio Vercel](https://portfolio-red-six-75.vercel.app/) après construction, puis sur le lien de téléchargement du CV.
