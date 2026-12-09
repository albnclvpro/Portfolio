# DESIGN.md

Relevé de la direction artistique existante (2026-12-09). Pas de refonte : tout ajout suit ce fichier.

## Direction
Minimaliste et technique, comme un canvas n8n : fond clair, nœuds encadrés reliés par des connecteurs, une seule couleur signature. Le site montre des choses réelles (captures, schémas, démos qui s'exécutent) plutôt que des illustrations.

## Couleurs (jetons dans `app/globals.css`, jamais en dur)
- Signature : orange brûlé `--primary` #ff4d00 ; `--primary-ink` #cc3e00 pour les petits textes (AA).
- Succès « nœud exécuté » : `--success` #1fa05c, `--success-ink` #15734a.
- Neutres : `--background` #ffffff, `--surface` / `--muted` #f7f7f5, `--border` #e0e0e0, `--muted-foreground` #5c5c57, `--foreground` #0a0a0a.
- Thème clair seulement.

## Typographie
- Titres : Clash Display (local), `font-heading`, graisse 600.
- Texte : Inter (`font-sans`). Choix existant, conservé.
- Technique (étiquettes, noms de fichiers, états) : JetBrains Mono (`font-mono`), 11 à 14 px.

## Formes
- Rayon de base `--radius` 0.625rem ; cartes en `rounded-xl`, boutons en pilule (existant).
- Cartes : bordure 1 px `border-border`, fond `bg-card`, en-tête « fichier » (trois pastilles, nom de fichier mono, état en `text-primary-ink`).
- Espacements : grille Tailwind de 4 px, sections `py-24 sm:py-32`, conteneur `max-w-6xl px-6`.

## Icônes
lucide-react seulement, même taille par contexte.

## Mouvement
- Apparition douce au défilement (`Reveal`), connecteurs des en-têtes de section qui se remplissent, nœuds des démos qui s'allument pendant l'exécution.
- Retour au survol et au clic sur les boutons.
- `prefers-reduced-motion` respecté partout (`useReducedMotion`, `motion-safe:`).

## Visuels
- Captures sur données simulées ou de démo seulement : aucune IP, aucun nom d'hôte réel, aucune donnée de santé ou de personne réelle.
- Sans capture possible : schéma SVG au format des nœuds n8n (`WorkflowVisualizer`).

## Ton
- Vouvoiement du visiteur, « je » pour Alban.
- Phrases courtes, faits vérifiables, état réel de chaque projet (en production, en cours, prototype, en cadrage).
- Pas de tiret cadratin, pas de formule creuse, aucun chiffre absent du CV ou des fiches projets.
- Positionnement : consultant intégration IA avec socle infra. Jamais « développeur ».
