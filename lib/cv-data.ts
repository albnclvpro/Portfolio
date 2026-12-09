import {
  Bot,
  Briefcase,
  Code2,
  GraduationCap,
  Scale,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/** Nœuds du CV orbital : contenu aligné sur le CV IA v2 du 2026-12-09 (public/AlbanCalvo_CV.pdf). */

export type CvNodeStatus = "acquis" | "en cours";

export interface CvNode {
  id: number;
  title: string;
  period: string;
  summary: string;
  details: string[];
  icon: LucideIcon;
  relatedIds: number[];
  status: CvNodeStatus;
  /** Niveau de maîtrise affiché (0-100). */
  mastery: number;
}

export const cvNodes: CvNode[] = [
  {
    id: 1,
    title: "Infra & Cloud",
    period: "2020 — 2025",
    summary:
      "6 ans d'administration systèmes & réseaux en production, de la PME au groupe (500 serveurs).",
    details: [
      "Azure AD, Active Directory, GPO, Office 365",
      "Windows Server, Linux, VMware, Hyper-V, Citrix",
      "Migrations datacenter, PRA/PCA, automatisation PowerShell",
    ],
    icon: Server,
    relatedIds: [2, 8, 5],
    status: "acquis",
    mastery: 95,
  },
  {
    id: 2,
    title: "Cybersécurité",
    period: "2020 — 2025",
    summary:
      "La sécurité comme réflexe : réseau, sauvegardes immuables et détection des menaces.",
    details: [
      "Fortinet, VPN, switches Aruba — Cisco CCNA 1-3 + Cybersec",
      "Veeam : immutabilité, tape, sécurisation des backups",
      "Darktrace, SentinelOne, formations cybersécurité",
    ],
    icon: ShieldCheck,
    relatedIds: [1, 7],
    status: "acquis",
    mastery: 85,
  },
  {
    id: 3,
    title: "Agents IA & RAG",
    period: "2025 — auj.",
    summary:
      "Conception d'agents avec mémoire vectorielle qui répondent depuis une base documentaire, sources à l'appui.",
    details: [
      "RAG : n8n + Supabase (pgvector) + Claude, connexion MCP",
      "Claude, GPT, Gemini, Mistral via API",
      "Prompt engineering avancé pour fiabiliser les agents",
    ],
    icon: Bot,
    relatedIds: [4, 5, 6],
    status: "en cours",
    mastery: 90,
  },
  {
    id: 4,
    title: "n8n & Make",
    period: "2025 — auj.",
    summary:
      "Automatisation de processus end-to-end : webhooks, APIs tierces, bases de données, notifications.",
    details: [
      "Pipeline RH : de l'email entrant au CRM + notification Slack",
      "Dashboard de veille IA : Airtable + n8n + résumés LLM",
      "Home lab CasaOS : Docker, n8n, Supabase auto-hébergés",
    ],
    icon: Workflow,
    relatedIds: [3, 6, 1],
    status: "acquis",
    mastery: 92,
  },
  {
    id: 5,
    title: "Dév. assisté par IA",
    period: "2025 — auj.",
    summary:
      "Des outils complets construits avec des agents de code, encadrés : relus, testés, sans secret dans le code.",
    details: [
      "Claude Code et Codex, 15 agents de relecture",
      "Détection de secrets avant chaque commit",
      "Supabase, RLS, webhooks, MCP",
    ],
    icon: Code2,
    relatedIds: [3, 4],
    status: "en cours",
    mastery: 85,
  },
  {
    id: 6,
    title: "TalcoLR",
    period: "janv. — oct. 2026",
    summary:
      "Responsable IA & automatisation en alternance : des agents IA sur des cas métiers réels.",
    details: [
      "Assistant RAG d'appels d'offres : environ 60 % de temps gagné par réponse",
      "Chatbot vocal de fin d'intervention : une soirée de rédaction gagnée",
      "Agents IA avec n8n et Supabase, accompagnement des équipes",
    ],
    icon: Briefcase,
    relatedIds: [3, 7, 8],
    status: "acquis",
    mastery: 75,
  },
  {
    id: 7,
    title: "Oreegami",
    period: "2025 — janv. 2027",
    summary:
      "Chef de projet IA & no-code, titre RNCP niveau 6.",
    details: [
      "Gestion de projet IA de bout en bout",
      "Après une licence Admin Sys & Réseau (2021) et un BTS GMSI (2020)",
    ],
    icon: GraduationCap,
    relatedIds: [6, 3],
    status: "en cours",
    mastery: 80,
  },
  {
    id: 8,
    title: "RGPD & EU AI Act",
    period: "2025 — auj.",
    summary:
      "La conformité intégrée dès la conception des automatisations, pas rattrapée après coup.",
    details: [
      "Minimisation des données, registres, durées de conservation",
      "Veille réglementaire IA continue",
    ],
    icon: Scale,
    relatedIds: [2, 6],
    status: "acquis",
    mastery: 80,
  },
];
