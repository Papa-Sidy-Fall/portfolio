# Portfolio de Papa Sidy Fall

## Objectif

Présenter les réalisations, les compétences et le parcours de Papa Sidy Fall, développeur full-stack web et mobile à Dakar. Le site donne accès aux projets publics, au CV et aux coordonnées professionnelles.

L’ordre de présentation est commun au portfolio et aux CV français et anglais.

1. [ASC Sonatel](https://ascsonatel.com/) — plateforme communautaire avec actualités, activités, boutique et espace de gestion.
2. [Gaindé Sportif](https://gaindesportif.com/) — boutique de maillots avec catalogue, personnalisation du flocage, suivi des commandes, administration et PWA. L’application utilise Next.js, TypeScript, NestJS, Prisma et PostgreSQL.
3. [I-LOGISTICS](https://logistics-senegal.com/) — site B2B de transit et de fret en français et en anglais, avec animations Motion, formulaire de devis et FAQ bilingue. Le site utilise Next.js, TypeScript, Motion et PHP.
4. [Don de sang](https://frontdondesang.vercel.app/) — application de coordination avec rendez-vous, campagnes, urgences et suivi des stocks.

L’application de gestion salariale et la plateforme de location immobilière figurent dans « Autres réalisations ». Les descriptions de Gaindé Sportif et d’I-LOGISTICS ont été vérifiées à partir de leurs pages publiques et des documents de contexte dans les dossiers locaux `Projet Gaindesportif` et `logistique-senegal`.

## Structure et conception

- `src/pages/home/data.ts` contient les projets, leurs liens et les coordonnées du portfolio. Les captures sont associées aux projets par leur identifiant dans `public/projects/`, avec l’extension WebP.
- Les textes français et anglais sont dans `src/i18n/local/`. Le bouton **EN** ou **FR** dans l’en-tête change la langue des sections, de la navigation et du formulaire. Le choix est mémorisé dans le navigateur. La première visite s’affiche en français.
- Les captures montrent les sites publics. La carte Gaindé Sportif présente la page d’accueil du club, et son lien ouvre le domaine principal, qui redirige vers la boutique.
- `src/index.css` rassemble les styles adaptatifs, les animations d’apparition et la perspective CSS 3D. Le portrait et les aperçus répondent au pointeur sur les appareils compatibles. Ils restent statiques quand la réduction des animations est activée.
- Le formulaire de contact prépare un brouillon dans le logiciel de messagerie du visiteur. Le visiteur envoie le message depuis ce logiciel.
- `cv/index.html` et `cv/en/index.html` sont les sources de consultation et d’impression. Les deux PDF A4 balisés utilisent une colonne, du texte sélectionnable et des liens cliquables. Le portfolio propose le PDF qui correspond à la langue sélectionnée. Les fichiers se terminent par `_FR.pdf` et `_EN.pdf`. Vercel redirige les anciennes URL de téléchargement vers les nouveaux noms.

## Assistant portfolio

L’assistant est accessible en bas à droite. Il traite les questions en français ou en anglais et affiche sa réponse dans la langue du site. Les réponses et les liens se mettent à jour si le visiteur change de langue pendant la conversation.

`src/pages/home/chat/knowledge.ts` rassemble les sujets, les formulations et les liens vers le CV, les projets en ligne et les dépôts publics. Les réponses ont été rédigées après lecture du CV, des documents locaux de projet et de dépôts publics tels que [BusBi](https://github.com/Papa-Sidy-Fall/MobileBusbi), [TaskFlow](https://github.com/Papa-Sidy-Fall/Projet-d-Orchestration-K8S) et [Don de sang](https://github.com/Papa-Sidy-Fall/backenddondesang).

Le moteur `matcher.ts` classe les sujets à partir de formulations bilingues et tolère les accents, les variantes d’écriture et les fautes simples. Il indique lorsqu’il propose un sujet proche. Quand une question reste ambiguë, l’assistant invite à préciser ou à choisir une suggestion. Les questions sont traitées dans le navigateur et la conversation reste en mémoire pour la durée de la page.

`conversation.ts` reconnaît les salutations, les échanges de politesse et les questions sur l’assistant. Une salutation suivie d’une question déclenche la réponse sur le sujet demandé. Les relances peuvent reprendre le dernier projet abordé, avec des réponses sur les technologies, les fonctionnalités, le rôle ou les sources. Les formulations de suivi et les suggestions sont disponibles dans les deux langues.

Chaque envoi affiche le message et un indicateur de saisie. La réponse apparaît après 1,1 à 1,75 seconde d’attente programmée. Changer de langue pendant l’attente traduit l’indicateur et la réponse. La fermeture conserve la conversation en cours, tandis que le bouton de nouvelle conversation efface les messages et annule une réponse en attente.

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

Pour modifier un CV, mettre à jour la source dans le dossier de sa langue, puis imprimer le document A4 depuis Chrome avec les en-têtes et pieds de page du navigateur désactivés. Enregistrer le résultat sous le même nom de PDF et vérifier l’ordre du texte extrait.

```bash
pdfinfo cv/CV_Papa_Sidy_Fall_Developpeur_Web_FR.pdf
pdftotext cv/CV_Papa_Sidy_Fall_Developpeur_Web_FR.pdf -
pdfinfo cv/en/CV_Papa_Sidy_Fall_Web_Developer_EN.pdf
pdftotext cv/en/CV_Papa_Sidy_Fall_Web_Developer_EN.pdf -
```

Pour vérifier le classement des réponses de l’assistant avec Node.js 22.

```bash
node --experimental-strip-types --disable-warning=ExperimentalWarning --test tests/chat-*.test.mjs
```

## Vérifications du 20 décembre 2026

- Les quatre sites liés ont répondu en HTTPS. Les quatre captures ont chargé dans Chrome.
- Le build de production local, ESLint et TypeScript ont passé leurs vérifications.
- Chrome a été testé de 320 à 1 440 px. Les contrôles couvraient la navigation tactile et clavier, les ancres, « Autres réalisations », la réduction des animations et le formulaire en mode brouillon.
- Axe n’a signalé aucune violation automatique WCAG A ou AA dans les vues testées à 390 et 1 440 px.
- Le téléchargement du CV depuis le build local correspond au fichier du dossier `cv`. Le PDF comporte deux pages A4 et l’extraction du texte respecte l’ordre des projets et des autres réalisations.
- La version bilingue a également passé le build, ESLint et TypeScript. Dans Chrome, les contrôles ont couvert le changement de langue par clic, toucher et clavier, sa persistance après rechargement, le formulaire anglais, l’affichage de 320 à 1 440 px et le téléchargement des deux PDF. Les deux fichiers téléchargés correspondent aux sources locales.
- L’assistant a passé huit tests unitaires et une vérification de quarante formulations françaises et anglaises. La recette Chrome de 320 à 1 440 px couvre les réponses proches, les questions hors sujet, le changement de langue pendant la conversation, la navigation au clavier, les téléchargements et les réponses avec le réseau désactivé.
- Le fonctionnement conversationnel a été vérifié par quinze tests unitaires et dans Chrome sur ordinateur et mobile. La recette couvre les salutations, les relances, le délai avec indicateur de saisie, le changement de langue pendant l’attente et la réinitialisation de la conversation.

La branche de publication est `main`. La version publique se vérifie sur [le portfolio Vercel](https://portfolio-red-six-75.vercel.app/) après construction, puis sur le lien de téléchargement du CV.
