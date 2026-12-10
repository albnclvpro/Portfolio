import type { WorkflowDefinition } from "@/lib/workflows";

/**
 * Réalisations présentées en tête du site (spec docs/specs/2026-12-09-vitrine-projets.md).
 * Sources des faits : CV v2 du 2026-12-09 et fiches projets du vault. Aucun chiffre
 * ailleurs. Captures : données simulées ou de démonstration seulement, aucune IP,
 * aucun nom d'hôte réel, aucune donnée de santé ni de personne réelle.
 */

export type ProjectStatus =
  | "en production"
  | "en cours"
  | "prototype"
  | "en cadrage"
  | "à la demande";

export type ProjectVisual =
  | {
      kind: "image";
      src: string;
      width: number;
      height: number;
      alt: string;
      /** Capture de téléphone : affichée en hauteur limitée, centrée. */
      portrait?: boolean;
    }
  | { kind: "schema"; workflow: WorkflowDefinition; label: string };

export interface Project {
  id: string;
  /** Nom du « fichier » affiché dans la barre de titre. */
  file: string;
  title: string;
  status: ProjectStatus;
  /** Deux à quatre phrases. */
  summary: string;
  stack: string[];
  visual: ProjectVisual;
  /** Légende sous le visuel. */
  note?: string;
  /** Photo d'illustration libre de droits, en bandeau au-dessus du visuel. Jamais présentée comme une capture. */
  cover?: { src: string; width: number; height: number; alt: string; credit: string };
}

type NodeSpec = [id: string, label: string, sublabel: string, x: number, y: number];

/** Même convention que lib/cases.ts : colonnes 13 / 37.5 / 62.5 / 87, lignes 16 à 84. */
function graph(nodes: NodeSpec[], edges: [string, string][]): WorkflowDefinition {
  return {
    autoRoute: true,
    nodes: nodes.map(([id, label, sublabel, x, y]) => ({ id, label, sublabel, x, y })),
    edges: edges.map(([from, to]) => ({ from, to })),
  };
}

export const mainProjects: Project[] = [
  {
    id: "pulse-board",
    file: "pulse_board.tsx",
    title: "Tableau de bord d'infrastructure",
    status: "en production",
    summary:
      "Une carte vivante de mon homelab : réseau, hyperviseur, services et stockage, reliés comme ils le sont vraiment. On y lit d'un coup d'œil les machines en ligne, les alertes, les mises à jour en attente et l'âge de la dernière sauvegarde. Il n'est joignable que depuis le réseau local ou le VPN.",
    stack: ["TypeScript", "Fastify", "React", "React Flow", "PostgreSQL"],
    visual: {
      kind: "image",
      src: "/projects/pulse-board-carte.png",
      width: 3200,
      height: 1800,
      alt: "Tableau de bord homelab : bandeau d'indicateurs (machines en ligne, alertes, mises à jour, dernière sauvegarde) et carte des machines et services reliés entre eux.",
    },
    note: "Capture sur données simulées, noms anonymisés, aucune adresse.",
  },
  {
    id: "kanban-agents",
    file: "kanban_agents.rs",
    title: "Kanban qui pilote des agents de code",
    status: "en cours",
    summary:
      "Chaque carte lance un agent (Claude Code ou Codex) dans un espace de travail isolé, avec un circuit plan, approbation, développement, tests, relecture et validation. On suit en direct les outils appelés et le coût de chaque carte. Je l'ai réécrit en Rust après avoir audité l'outil open source d'origine, jugé trop permissif.",
    stack: ["Rust", "axum", "SQLite", "PWA", "WireGuard"],
    visual: {
      kind: "image",
      src: "/projects/kanban-agents-illustration.svg",
      width: 680,
      height: 400,
      alt: "Illustration d'un tableau kanban à trois colonnes (plan, en cours, fait) : une carte en cours montre l'agent actif, les outils appelés, la durée et le coût.",
    },
    note: "Illustration avec des données fictives, pas une capture : l'application est en cours de développement.",
  },
  {
    id: "assistant-souverain",
    file: "assistant_souverain.md",
    title: "Assistant IA souverain pour une PME",
    status: "en cours",
    summary:
      "Un assistant IA fermé pour une PME, sur un corpus fictif, avec un modèle local hébergé sur une infrastructure maîtrisée. La première brique est en place : une passerelle authentifiée vers le modèle. La recherche dans les mails et les fichiers, les citations de sources et le filtrage des documents par utilisateur restent à réaliser.",
    stack: ["Ollama", "Open WebUI", "FastAPI", "JWT", "RAG"],
    cover: {
      src: "/projects/assistant-souverain-illustration.jpg",
      width: 1200,
      height: 674,
      alt: "",
      credit: "Illustration : salle de serveurs, photo de Taylor Vick sur Unsplash (licence Unsplash).",
    },
    visual: {
      kind: "schema",
      label: "Architecture de l'assistant souverain",
      workflow: graph(
        [
          ["user", "Salarié", "question", 13, 50],
          ["ui", "Interface", "Open WebUI", 37.5, 16],
          ["gw", "Passerelle", "JWT + droits", 37.5, 84],
          ["rag", "Recherche", "docs autorisés", 62.5, 50],
          ["llm", "Modèle local", "Ollama", 87, 16],
          ["rep", "Réponse", "+ sources", 87, 84],
        ],
        [
          ["user", "ui"],
          ["ui", "gw"],
          ["gw", "rag"],
          ["rag", "llm"],
          ["llm", "rep"],
        ],
      ),
    },
    note: "Architecture cible : modèle et corpus hébergés sur une infrastructure maîtrisée.",
  },
  {
    id: "anon-gateway",
    file: "anon_gateway.rs",
    title: "Passerelle de pseudonymisation",
    status: "en cadrage",
    summary:
      "Pour un médecin ou un avocat qui veut utiliser un modèle d'IA sans lui confier de données identifiantes. La passerelle remplace noms, adresses et numéros par des jetons, envoie le texte masqué, puis remet les vraies valeurs dans la réponse. La table de correspondance reste chiffrée sur le poste. Cadrage fait, pas encore de code.",
    stack: ["Rust", "Chiffrement local", "API Claude"],
    cover: {
      src: "/projects/anon-gateway-illustration.jpg",
      width: 1200,
      height: 799,
      alt: "",
      credit: "Illustration : cadenas sur un clavier, photo de Sasun Bughdaryan sur Unsplash (licence Unsplash).",
    },
    visual: {
      kind: "schema",
      label: "Principe de la passerelle de pseudonymisation",
      workflow: graph(
        [
          ["doc", "Document", "sur le poste", 13, 50],
          ["detect", "Détection", "noms, n°, adresses", 37.5, 16],
          ["jetons", "Jetons", "[PATIENT_1]", 37.5, 84],
          ["api", "Modèle IA", "texte masqué", 62.5, 50],
          ["table", "Table locale", "chiffrée", 87, 16],
          ["rep", "Réponse", "valeurs remises", 87, 84],
        ],
        [
          ["doc", "detect"],
          ["detect", "jetons"],
          ["jetons", "api"],
          ["api", "table"],
          ["table", "rep"],
        ],
      ),
    },
    note: "Principe retenu au cadrage. Validation avant envoi par défaut.",
  },
];

/** Agents Hermes : une carte par équipe. */
export const hermesTeams: Project[] = [
  {
    id: "hermes-emploi",
    file: "equipe_emploi.md",
    title: "Emploi",
    status: "en production",
    summary:
      "Un script lit chaque jour environ 300 offres sur six sources et en retient une sélection. Un agent rédige les candidatures, un autre prépare la prospection. Un service séparé, seul à détenir l'accès à la messagerie, n'envoie qu'après ma validation.",
    stack: ["Python", "Mistral", "Discord"],
    visual: {
      kind: "schema",
      label: "Équipe Emploi",
      workflow: graph(
        [
          ["offres", "Offres", "6 sources", 13, 50],
          ["veille", "Veilleur", "script", 37.5, 16],
          ["cand", "Candidatures", "agent", 37.5, 84],
          ["brouillon", "Brouillon", "Discord", 62.5, 50],
          ["ok", "Validation", "Alban", 87, 16],
          ["envoi", "Envoi", "après accord", 87, 84],
        ],
        [
          ["offres", "veille"],
          ["veille", "cand"],
          ["cand", "brouillon"],
          ["brouillon", "ok"],
          ["ok", "envoi"],
        ],
      ),
    },
  },
  {
    id: "hermes-pilotage",
    file: "equipe_pilotage.md",
    title: "Pilotage",
    status: "en production",
    summary:
      "Un agent chef de projet lit l'état de mes projets, repère les fiches qui dorment et les décisions en attente. Il propose, il ne décide pas : brief le lundi, point des décisions chaque soir, bilan le vendredi.",
    stack: ["Mistral", "Obsidian", "Discord"],
    visual: {
      kind: "schema",
      label: "Équipe Pilotage",
      workflow: graph(
        [
          ["fiches", "Fiches projets", "notes", 14, 50],
          ["chef", "Chef de projet", "agent", 50, 16],
          ["brief", "Brief, bilan", "planifiés", 50, 84],
          ["alban", "Décision", "Alban", 86, 50],
        ],
        [
          ["fiches", "chef"],
          ["chef", "brief"],
          ["brief", "alban"],
        ],
      ),
    },
  },
  {
    id: "hermes-linkedin",
    file: "equipe_linkedin.md",
    title: "LinkedIn",
    status: "en cours",
    summary:
      "Un agent prépare des brouillons de posts, un autre regarde ce qui fonctionne. La publication passe par un petit service dédié, déclenché seulement par ma validation.",
    stack: ["Mistral", "Discord"],
    visual: {
      kind: "schema",
      label: "Équipe LinkedIn",
      workflow: graph(
        [
          ["sujet", "Sujet", "idée", 14, 50],
          ["redac", "Rédaction", "agent", 50, 16],
          ["analyse", "Analyse", "agent", 50, 84],
          ["ok", "Validation", "puis publication", 86, 50],
        ],
        [
          ["sujet", "redac"],
          ["analyse", "redac"],
          ["redac", "ok"],
        ],
      ),
    },
  },
  {
    id: "hermes-shorts",
    file: "equipe_shorts.md",
    title: "Shorts",
    status: "prototype",
    summary:
      "Un agent studio propose des idées de vidéos courtes sur l'actualité de l'IA, sources citées. Un vérificateur contrôle les faits avant tout montage.",
    stack: ["Mistral", "HyperFrames"],
    visual: {
      kind: "schema",
      label: "Équipe Shorts",
      workflow: graph(
        [
          ["veille", "Actualité IA", "sources", 14, 50],
          ["studio", "Studio", "agent", 50, 16],
          ["verif", "Vérificateur", "faits", 50, 84],
          ["montage", "Montage", "après validation", 86, 50],
        ],
        [
          ["veille", "studio"],
          ["studio", "verif"],
          ["verif", "montage"],
        ],
      ),
    },
  },
  {
    id: "hermes-vie-courante",
    file: "equipe_vie_courante.md",
    title: "Vie courante",
    status: "prototype",
    summary:
      "Un agent trie le courrier, crée des rappels et cherche des sorties près de chez moi. Testé en réel en décembre 2026, encore en mise en route.",
    stack: ["Mistral", "Gmail", "Discord"],
    visual: {
      kind: "schema",
      label: "Équipe Vie courante",
      workflow: graph(
        [
          ["mails", "Courrier", "boîte mail", 14, 50],
          ["agent", "Assistant", "agent", 50, 16],
          ["rappels", "Rappels", "sorties", 50, 84],
          ["salon", "Salon", "Discord", 86, 50],
        ],
        [
          ["mails", "agent"],
          ["agent", "rappels"],
          ["rappels", "salon"],
        ],
      ),
    },
  },
  {
    id: "hermes-experts",
    file: "equipe_experts.md",
    title: "Experts",
    status: "à la demande",
    summary:
      "L'équipe réunit des agents juriste et DPO, auditeur sécurité et automaticien. Les autres équipes les appellent pour un avis sur un point de conformité, une configuration ou un workflow.",
    stack: ["Mistral", "RGPD", "Sécurité"],
    visual: {
      kind: "schema",
      label: "Experts à la demande",
      workflow: graph(
        [
          ["equipe", "Équipe", "question", 14, 50],
          ["dpo", "Juriste DPO", "avis", 50, 16],
          ["secu", "Sécurité", "audit", 50, 50],
          ["auto", "Automaticien", "workflow", 50, 84],
          ["retour", "Avis", "à l'équipe", 86, 50],
        ],
        [
          ["equipe", "dpo"],
          ["equipe", "secu"],
          ["equipe", "auto"],
          ["dpo", "retour"],
          ["secu", "retour"],
          ["auto", "retour"],
        ],
      ),
    },
  },
];

/** Applications familiales : capture de démo et deux lignes, rien sur le fonctionnement. */
export const familyApps: Project[] = [
  {
    id: "victoire-board",
    file: "victoire_board.app",
    title: "Application familiale de suivi",
    status: "en production",
    summary:
      "Une application installable sur téléphone, conçue et utilisée par notre famille. Données sensibles cloisonnées : 1 224 tests automatisés, 416 contrôles d'isolation sur 416.",
    stack: ["PWA", "Supabase", "RLS"],
    visual: {
      kind: "image",
      src: "/projects/victoire-board-demo.png",
      width: 780,
      height: 1688,
      alt: "Écran Famille de l'application sur un compte de démonstration : semaine en cours et rendez-vous marqués « exemple ».",
      portrait: true,
    },
    note: "Compte de démonstration, données fictives.",
  },
  {
    id: "npi",
    file: "npi.app",
    title: "Application de soins à domicile",
    status: "en cours",
    summary:
      "Une seconde application, sortie de la première quand le besoin a grandi, pour un suivi de soins à la maison. Montrée ici sur sa version de démonstration, qui n'enregistre rien.",
    stack: ["PWA", "Supabase", "RLS"],
    visual: {
      kind: "image",
      src: "/projects/npi-demo.jpg",
      width: 780,
      height: 1688,
      alt: "Écran d'accueil de la version de démonstration, bandeau « données fictives, rien n'est enregistré ».",
      portrait: true,
    },
    note: "Version de démonstration, données fictives.",
  },
];
