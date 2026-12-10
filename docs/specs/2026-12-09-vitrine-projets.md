# Vitrine des réalisations en tête du portfolio

Statut : livrée (2026-12-10, commit 8603439 en production). Validée par Alban le 2026-12-09. Niveau 2 (refonte de la page d'accueil, sans refonte de la DA).

## Problème
Un recruteur qui ouvre alban-calvo-automations.website lit d'abord l'accroche, le « à propos » et le CV orbital avant de voir ce qu'Alban a fait. Alban veut l'inverse : ce qu'il a construit d'abord, les démos ensuite, le reste après. Positionnement à refléter : consultant intégration IA avec socle infra (cadrer, déployer sur une infra sûre, former).

## Décisions d'Alban (2026-12-09)
- Ordre : accroche courte, **Réalisations**, **Démos n8n**, puis à propos, CV, cas concrets, stack, contact.
- Réalisations : une carte par projet, avec capture ou schéma, deux à quatre phrases, technos, état réel. Pas de reprise des démos n8n.
- victoire-board et NPI : une capture sur données de démo et deux lignes, aucun détail de fonctionnement (idée à protéger).
- Publication depuis le PC (dépôt `projets/portfolio`, compte GitHub albnclvpro), push sur `main` = déploiement Vercel.

## Projets à présenter
| Projet | Visuel | Source |
|---|---|---|
| pulse-board (dashboard d'infra animé) | capture, noms anonymisés, aucune IP | fiche vault pulse-board, `portfolio-assets/pulse-board-carte.png` (À VÉRIFIER) |
| kanban-agents (kanban avec agent) | capture | fiche kanban-agents-rust |
| Anonymisation (probablement `divers/anon-gateway`, À CONFIRMER) | capture ou schéma | `projets/divers/anon-gateway` |
| Assistant IA souverain (RAG local) | schéma d'architecture | fiche assistant-souverain, docs du dépôt |
| Agents Hermes : une carte par équipe (Pilotage, Vie courante, Shorts, LinkedIn, Emploi, experts) | schéma par équipe | fiche hermes-swarm |
| victoire-board | une capture démo + deux lignes | `Documents/.../captures-portfolio/` (fausses données) |
| NPI | une capture démo + deux lignes | fiche npi-app, base de démo seulement |

## Critères d'acceptation
- CA1 : sous l'accroche, la première section est « Réalisations », visible sans défiler plus d'un écran sur mobile 375 px.
- CA2 : les démos n8n suivent immédiatement les réalisations ; à propos, CV, cas, stack et contact viennent après.
- CA3 : chaque carte a un visuel (capture ou schéma), un texte de deux à quatre phrases, les technos et un état réel (en production, en cours, prototype).
- CA4 : aucune IP, aucun nom d'hôte réel, aucune donnée de santé ni donnée réelle de personne sur une capture ; victoire-board et NPI sur fausses données seulement.
- CA5 : aucun chiffre ni résultat absent de `base-profil.md` ou des fiches vault ; ce qui manque est signalé, pas inventé.
- CA6 : faits corrigés : plus de « Alternance chez TalcoLR 2026-2027 », frise 2020-2025, lien LinkedIn `alban-calvo-7ba919158`, CV v2 du 2026-12-09 en téléchargement.
- CA7 : `npm run build` vert, `npm audit` cité, `gitleaks detect` propre, `/audit-lancement` passé, contrôle clavier et contraste des nouvelles cartes.

## Lots
1. Claude : ordre des sections, composant de carte et section Réalisations (CA1, CA2, CA3), corrections de faits (CA6).
2. Claude : captures anonymisées (navigateur, données de démo) et schémas SVG (CA4).
3. Codex (`relis`) : relecture du diff ; Mistral : relecture des textes FR.
4. Claude : vérification et mise en ligne (CA7).

## À préciser
- Confirmer que le projet d'anonymisation est `anon-gateway`.
- Les 25 vulnérabilités `npm audit` (dont 3 critiques) déjà présentes : mise à jour des dépendances à traiter dans un lot à part.
- La copie du Mac (`~/Documents/Claudecodedev/Portfolio`) a un `CLAUDE.md` modifié et le trailer non suivi : à commiter ou à abandonner avant de reprendre sur le PC.
