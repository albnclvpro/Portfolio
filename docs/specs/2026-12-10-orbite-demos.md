# « Démos live » en orbite de tuiles (2026-12-10)

Validé par Alban le 2026-12-10 après l'essai sur « Ce que j'ai construit ». On réutilise `components/orbit.tsx` tel quel (rotation continue, révision 1 de `2026-12-10-orbite-realisations.md`). Toute modification de `orbit.tsx` doit rester rétrocompatible avec les deux orbites de `projects.tsx`.

## Ce qui change

- `components/demo/demo-list.tsx` : `RagShowcase` reste en ouverture, au-dessus, sans changement. Les 8 démos (RH, LinkedIn, CV, e-mail, scraper, sentiment, RGPD, GTM) passent dans une orbite.
- **Tuile** : nom ou titre de la démo, une phrase de description, et le schéma du workflow en version statique (`WorkflowVisualizer` au repos) si ça tient. Sinon une icône et le titre. Les données viennent des composants ou des constantes existants. Ne rien inventer.
- **Détail** : un clic sur la tuile de devant (« Essayer la démo ») ouvre la démo complète et interactive dans le panneau sous l'orbite, avec le même mécanisme que les projets (Échap, focus rendu à la tuile). Une seule démo est montée à la fois.
- **Démo ouverte** : l'orbite est en pause tant que le panneau est ouvert, puis reprend à la fermeture.
- Aucun changement aux appels webhook, à la validation, au rate limiting ni aux routes API.

## Périmètre de fichiers

- `components/demo/demo-list.tsx`
- si nécessaire, un petit fichier de métadonnées des démos dans `components/demo/`
- `components/orbit.tsx` : seulement une prop optionnelle si besoin, par exemple le libellé du bouton de détail ou la pause quand le détail est ouvert
- Rien côté `app/api`.

## Vérifications

`tsc` et `lint` seulement. Pas de `npm run build` : Claude le lance. Commit sur `agent/codex/animations-cartes`, ni push ni fusion.
