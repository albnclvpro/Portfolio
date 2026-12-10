# Spec : icônes animées et modernisation visuelle

Statut : validée (2026-12-10)
Niveau : 1 (fonctionnalité dans l'appli existante). DA : `DESIGN.md`, inchangée.

## Problème
Le site est sobre et Alban aime sa DA. Il veut plus de vie, un côté « futuriste », sans GIF (jugés laids) et sans changer la direction.

## Décisions d'Alban (2026-12-10)
- Particules : dans l'accroche, à droite du titre sur ordinateur. Elles forment le monogramme « AC » et s'écartent au passage de la souris, puis se reforment.
- Icônes : les icônes lucide actuelles, animées à l'apparition et au survol, un mouvement adapté à chaque élément. Pas d'icônes sur mesure.
- Effets en plus : halo orange qui suit la souris sur les cartes, titres de section qui se décodent, connecteurs animés type n8n dans la grille de fond de l'accroche.
- Pas d'URL de référence (site « sikemux / Cycmux » introuvable) : on part de la description.

## Périmètre
Dans : accroche (`hero.tsx`), en-tête de section (`section-heading.tsx`), cartes Réalisations et Cas (`projects.tsx`, `cases.tsx`), icônes de À propos (`about.tsx`, `lib/cv-data.ts`), des cas concrets (`lib/cases.ts`, icône à ajouter) et de Stack/Méthode (`stack.tsx`).
Hors : changement de couleurs, polices ou mise en page ; thème sombre ; Three.js ou WebGL ; son.

## Critères d'acceptation
- CA1 : sur ordinateur (≥ 1024 px), un canvas à droite du titre affiche « AC » en particules orange `--primary` et neutres ; la souris repousse les particules dans un rayon d'environ 80 px, elles reviennent en moins d'une seconde.
- CA2 : sur mobile (< 768 px), pas d'interaction souris ; le monogramme est affiché sous le titre en version réduite ou fixe, sans débordement horizontal à 375 px.
- CA3 : `prefers-reduced-motion` : particules figées en « AC », aucun décodage, aucun connecteur animé, icônes statiques, halo désactivé.
- CA4 : le canvas est chargé après le contenu (import dynamique côté client) ; le titre reste l'élément LCP ; animation en pause quand l'accroche sort de l'écran ou l'onglet est caché ; au plus ~1 500 particules.
- CA5 : chaque expérience de À propos, chaque cas concret et chaque bloc de Stack/Méthode a une icône lucide avec un mouvement propre (liste dans le lot 2), joué une fois à l'apparition et au survol, en `transform`/`opacity` seulement.
- CA6 : les cartes Réalisations et Cas ont un halo radial orange léger sous le curseur (opacité ≤ 0,15), invisible au clavier et sur écran tactile, sans gêner la lecture.
- CA7 : les titres `h2` des sections se décodent une fois à l'apparition (moins de 800 ms), le texte final est dans le DOM dès le départ (lecteurs d'écran et SEO intacts).
- CA8 : des impulsions orange parcourent quelques lignes de la grille de l'accroche, sans passer derrière le texte du titre.
- CA9 : `npm run build`, lint et `tsc` verts ; console sans erreur ; aucune nouvelle dépendance hors `framer-motion` et `lucide-react` déjà présents.

## Lots
| Lot | Qui | Fichiers | CA |
|---|---|---|---|
| 1 Particules et connecteurs de l'accroche | Claude (réglage visuel à l'écran) | `components/hero/particles-logo.tsx` (nouveau), `components/sections/hero.tsx` | CA1 à CA4, CA8 |
| 2 Icônes animées | Codex | `components/animated-icon.tsx` (nouveau), `about.tsx`, `cases.tsx`, `stack.tsx`, `lib/cases.ts`, `lib/cv-data.ts` | CA3, CA5 |
| 3 Halo et titres décodés | Codex | `components/spotlight-card.tsx`, `components/decode-text.tsx` (nouveaux), `projects.tsx`, `section-heading.tsx` | CA3, CA6, CA7 |

Lot 2 et lot 3 se partagent `cases.tsx` : lot 3 seulement après la fusion du lot 2. Relecture : Codex relit le lot 1, Mistral les lots 2 et 3. Puis `accessibilite` sur l'ensemble (mouvement, focus) et `/audit-lancement`.

### Mouvements proposés (lot 2, à ajuster)
Serveur : voyants qui clignotent. Bouclier : contour qui se trace. Bot : yeux qui clignent. Workflow : points qui circulent. Code : chevrons qui s'écartent. Mallette : léger rebond. Diplôme : bascule. Balance : oscillation. Cas concrets : icône choisie selon le sujet du cas.

## Vérification
375 px et 1440 px dans l'aperçu, avec et sans `prefers-reduced-motion` (émulation), test au clavier, Lighthouse mobile : LCP non dégradé par rapport à la production actuelle.

## À PRÉCISER
- Rendu mobile exact du monogramme (canvas réduit ou image fixe) : tranché au lot 1 après essai à l'écran.
