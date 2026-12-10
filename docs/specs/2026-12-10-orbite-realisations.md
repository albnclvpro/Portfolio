# Section « Ce que j'ai construit » en orbite de tuiles (2026-12-10)

Demandé par Alban le 2026-12-10. Version d'essai à juger sur l'aperçu. Si elle est validée, le même composant servira ensuite à la section « Démos live ». Il doit donc être générique : il reçoit une liste d'éléments et une fonction de rendu de tuile, et ne dépend pas de `Project`.

## Comportement

- **Orbite 3D** : les tuiles tournent en cercle (ellipse) autour d'un centre. Celle de devant est à l'échelle 1, nette et au-dessus des autres. Plus une tuile est loin, plus elle est petite et estompée (échelle ~0,6 à 0,75, opacité ~0,4 à 0,6, légère inclinaison), avec un z-index qui suit la profondeur. framer-motion pour les transitions, pas de nouvelle dépendance.
- **Rotation automatique** : une tuile toutes les ~4 s.
- **Survol et focus** : l'orbite s'arrête tant que le pointeur est sur l'orbite ou qu'un élément a le focus clavier. Elle reprend quand ils la quittent.
- **Navigation** :
  - des boutons Précédent et Suivant (avec `aria-label`) ;
  - un clic sur une tuile de derrière la fait passer devant ;
  - les flèches gauche et droite du clavier quand l'orbite a le focus ;
  - le glissement du doigt sur mobile.
- **Pause** : un bouton Pause / Reprendre visible, obligatoire au titre du critère WCAG 2.2.2.
- **Mouvement réduit** : si `useReducedMotion()` vaut vrai ou null, pas de rotation automatique ni d'effet 3D. Les tuiles s'affichent en grille simple ou en rangée défilable, et la navigation reste possible.
- **Indicateur** : la position (« 2 / 6 »), et des points cliquables si ça tient sur la largeur.

## Tuile

Une tuile courte (~260 à 300 px de large) affiche :
- le nom de fichier ;
- l'état ;
- le titre ;
- l'animation de la carte (`ProjectAnimation`), quand il y en a une.

Un clic sur la tuile de devant, ou Entrée quand elle a le focus, ouvre la carte complète actuelle (`ProjectCard` : schéma, résumé, stack). L'ouverture se fait dans un panneau sous l'orbite, ou dans une fenêtre modale (`dialog` accessible, Échap pour fermer, focus rendu à la tuile), selon ce qui est le plus simple et le plus robuste. Les tuiles de derrière sont `aria-hidden` ou `inert` ; seule celle de devant reçoit le focus.

Les animations des tuiles de derrière sont figées sur leur état statique. Seule celle de devant tourne.

## Où l'appliquer

Dans `components/sections/projects.tsx` :
- les projets principaux forment une orbite ;
- les 6 équipes Hermes forment une autre orbite, sous la capture Hermes ;
- les deux applis familiales restent en grille.

Les titres, les textes d'introduction et la capture Hermes ne bougent pas.

## Mise en page

- Sur ordinateur, la hauteur de l'orbite fait ~420 à 480 px.
- À 375 px :
  - aucun débordement horizontal de la page ;
  - les tuiles de côté peuvent sortir partiellement du cadre, qui est coupé par `overflow-hidden` ;
  - la tuile de devant reste entière.
- Aucune couleur hors thème.

## Périmètre de fichiers

- Nouveau : `components/orbit.tsx`, le composant générique.
- `components/sections/projects.tsx`.
- `components/project-animations/index.tsx`, seulement s'il faut une prop pour figer une animation.
- Rien d'autre.

## Vérifications

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build` (avec `--webpack` si Turbopack échoue sur le port)
- `gitleaks detect --no-git -s components`

Ensuite, commit sur `agent/codex/animations-cartes` avec cette spec. Ni push ni fusion.

## Révision 1 (2026-12-10, retour d'Alban : « elles ne gravitent pas comme un carrousel »)

La rotation par sauts toutes les 4 s est remplacée par une **rotation continue**, comme un manège vu de face.

- L'angle de l'anneau avance en continu (une `useMotionValue` pilotée par `useAnimationFrame`), à environ un tour complet en 30 à 40 s. Les tuiles se répartissent régulièrement sur l'anneau.
- La position, l'échelle, l'opacité, le z-index et une légère rotation Y (perspective CSS) se calculent à chaque image à partir de l'angle de chaque tuile. Toutes les tuiles restent visibles autour de l'anneau. Celles du fond sont petites, estompées et derrière les autres.
- La tuile de devant est celle qui est la plus proche de l'avant. Elle seule est cliquable pour « Voir les détails » et reçoit le focus. Le compteur « 2 / 6 » et les points suivent cette tuile.
- Le survol, le focus et le bouton Pause figent l'anneau à l'endroit où il se trouve, sans saut. La rotation reprend en douceur.
- Précédent, Suivant, un clic sur une tuile du fond ou un clic sur un point font tourner l'anneau en animation (~0,6 s) jusqu'à ce que la tuile choisie soit devant. La rotation reprend ensuite.
- Sur mobile, le glissement du doigt fait tourner l'anneau directement, et le lâcher se cale sur la tuile la plus proche.
- En mouvement réduit, rien ne change par rapport à la version actuelle.
- Les animations internes des tuiles restent figées, sauf celle de la tuile de devant.
- Pas de `npm run build` dans le bac à sable : Claude le lance. Lancer `tsc` et `lint` seulement.
