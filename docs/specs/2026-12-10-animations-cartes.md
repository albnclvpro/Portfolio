# Animations des cartes « Réalisations » (2026-12-10)

Validé par Alban le 2026-12-10. Remplace les deux photos Unsplash et l'illustration SVG statique du kanban par trois petites animations qui montrent ce que fait chaque projet.

## Périmètre de fichiers

- `lib/projects.ts` : retirer le champ `cover` (type et données), ajouter un champ optionnel `animation?: "pseudonymisation" | "souverain" | "kanban"`.
- `components/sections/projects.tsx` : retirer le rendu `cover`, rendre l'animation dans le bloc `bg-surface p-4`, au-dessus du visuel.
- Nouveau : `components/project-animations/` (un fichier par animation + un index).
- `public/projects/assistant-souverain-illustration.jpg` et `anon-gateway-illustration.jpg` : supprimer.
- Kanban : l'animation remplace l'image SVG. Rendre `visual` optionnel dans `Project` (ou ajouter un `kind: "animation"`), au choix le plus simple. Supprimer `public/projects/kanban-agents-illustration.svg` s'il n'est plus utilisé. Garder la note « Illustration avec des données fictives, pas une capture : l'application est en cours de développement. »
- Rien d'autre. Ne pas toucher `CLAUDE.md`, `SUIVI.md`, `CODEBASE_SUMMARY.md`, `.claude/`, `.env*`.

## Les trois animations

Hauteur ~180-220 px dans la carte (largeur ~440 px sur ordinateur, ~330 px à 375 px de large). Lisible sans zoom : texte 11-12 px minimum.

1. **pseudonymisation** (carte anon-gateway). Une phrase fictive en police mono, par exemple « Mme Martin, née le 12/03/1961, 4 rue des Lilas, Lyon ». Étapes en boucle : les données identifiantes se surlignent en orange, puis deviennent `[PATIENT_1]`, `[DATE_1]`, `[ADRESSE_1]` ; le texte masqué part vers une boîte « Modèle IA » ; une réponse revient avec des jetons ; les vraies valeurs réapparaissent (« remises sur le poste »).
2. **souverain** (carte assistant-souverain). Une question part d'un « Salarié », entre dans une zone encadrée « Infrastructure de la PME » qui contient Passerelle (JWT), Recherche (documents autorisés) et Modèle local (Ollama), puis revient avec « Réponse + sources ». À côté de la zone, un nuage « Cloud public » reste grisé, aucun flux n'y va.
3. **kanban** (carte kanban-agents). Trois colonnes Plan / En cours / Fait, reprendre les données fictives de l'ancien SVG (`public/projects/kanban-agents-illustration.svg`, à lire avant de le supprimer). La carte « En cours » (agent actif, tests qui passent à ✓ 24 tests) glisse dans « Fait », puis la boucle recommence. Mention « données fictives » visible.

## Règles

- framer-motion (déjà installé), comme `components/animated-icon.tsx`. Composants `"use client"`.
- Couleurs du thème uniquement (classes Tailwind `text-primary`, `bg-primary`, `text-primary-ink`, `bg-muted`, `border-border`, `text-muted-foreground`, `font-mono`). Pas de nouvelle couleur.
- Démarre quand la carte entre à l'écran (`whileInView` / `onViewportEnter`), se met en pause hors écran si simple à faire.
- `useReducedMotion()` vrai ou inconnu (null, rendu serveur) : état final statique, lisible, sans boucle.
- Accessibilité : conteneur `role="img"` avec un `aria-label` qui décrit le principe en une phrase ; les éléments animés `aria-hidden`.
- Pas de débordement horizontal à 375 px.
- Pas de dépendance nouvelle. Pas de faux chiffre présenté comme réel : tout est fictif et dit comme tel.

## Vérifications à lancer et citer

`npx tsc --noEmit`, `npm run lint`, `npm run build`, `gitleaks detect --no-git -s components lib public`. Pas de `npm install` d'autre paquet. Ne pas pousser, ne pas fusionner : commit sur la branche `agent/codex/animations-cartes` seulement.
