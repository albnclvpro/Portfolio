# Animations des cartes des équipes Hermes (2026-12-10)

Demandé par Alban le 2026-12-10, après validation des trois animations des projets (`2026-12-10-animations-cartes.md`). Même mécanique, mêmes règles : relire cette spec-là d'abord, ses sections « Règles » et « Vérifications » s'appliquent telles quelles.

## Périmètre de fichiers

- `lib/projects.ts` : ajouter `animation` aux six entrées de `hermesTeams`, étendre le type.
- `components/project-animations/index.tsx` : enregistrer les six animations avec leur `aria-label`.
- Nouveaux fichiers : `components/project-animations/hermes-*.tsx` (un par équipe).
- Les schémas restent sous l'animation, comme pour les projets.
- Rien d'autre.

## Message commun

Chaque animation montre le même principe : les agents préparent, Alban valide. L'étape « validation humaine » doit être visible dans toutes celles où elle existe. Toutes les données sont fictives (mention « Données fictives » déjà affichée par le conteneur). Aucun chiffre de résultat inventé (pas de taux d'engagement, pas de nombre d'entretiens obtenus).

## Les six animations

1. **hermes-emploi** : une liste d'offres fictives défile (« Dev Python, Lyon », « Data engineer, remote »…). La plupart se grisent, deux sont retenues. Un brouillon de candidature apparaît dans un encadré « Discord ». Il porte d'abord « attend ton accord », puis « ✓ validé », puis « envoyé ». Seul chiffre permis : « ~300 offres lues par jour », qui vient du résumé.
2. **hermes-pilotage** : une rangée Lun / Mar / Mer / Jeu / Ven. Le lundi s'allume avec « Brief », chaque soir un petit « Décisions », et le vendredi « Bilan ». Une fiche projet fictive est signalée « en sommeil depuis 21 jours ». L'agent propose « relancer ou archiver ? » et la décision revient à « Alban ».
3. **hermes-linkedin** : un brouillon de post s'écrit ligne par ligne. L'agent d'analyse ajoute une remarque fictive (« accroche trop longue, raccourcir »), puis le brouillon se raccourcit. Il passe en « attend ton accord » et finit sur « publié après validation ».
4. **hermes-shorts** : une idée de vidéo fictive porte deux sources citées. Le vérificateur contrôle trois affirmations : ✓, ✓, puis ✗ (« source introuvable »). L'affirmation fausse est retirée, puis l'idée passe à « prête pour le montage, après validation ».
5. **hermes-vie-courante** : trois mails fictifs (une facture, une newsletter, une invitation) se trient. La facture donne « rappel le 15 », la newsletter « archivée », et l'invitation « sortie proposée samedi ». Le résumé arrive dans un encadré « salon Discord ».
6. **hermes-experts** : une équipe pose une question fictive (« Combien de temps garder un CV reçu ? »). Elle va vers trois experts : Juriste DPO, Sécurité et Automaticien. Seul le juriste DPO s'allume et répond « 2 ans max après le dernier contact, puis suppression ». L'avis revient à l'équipe.

## Contraintes de mise en page

Même conteneur que les projets (220 px de haut). La zone de contenu fait 275 px de large à 375 px d'écran. Aucun chevauchement, aucun dépassement vertical ni horizontal à 275 px comme à 440 px. Vérifier `scrollHeight <= clientHeight` sur le bloc `aria-hidden`.

## Vérifications

`npx tsc --noEmit`, `npm run lint`, `npm run build` (`--webpack` si Turbopack échoue sur le port), `gitleaks detect --no-git -s components lib`. Commit sur `agent/codex/animations-cartes`, avec cette spec. Ni push ni fusion.
