"use client";

import { Workflow } from "lucide-react";
import type { ComponentType } from "react";
import Orbit from "@/components/orbit";
import type { DemoId } from "@/types/demos";
import RagShowcase from "@/components/demo/rag-showcase";
import RhDemo from "@/components/demo/demos/rh-demo";
import LinkedinDemo from "@/components/demo/demos/linkedin-demo";
import CvDemo from "@/components/demo/demos/cv-demo";
import EmailDemo from "@/components/demo/demos/email-demo";
import ScraperDemo from "@/components/demo/demos/scraper-demo";
import SentimentDemo from "@/components/demo/demos/sentiment-demo";
import RgpdDemo from "@/components/demo/demos/rgpd-demo";
import GtmDemo from "@/components/demo/demos/gtm-demo";

interface DemoPreview {
  id: DemoId;
  title: string;
  description: string;
  Component: ComponentType;
}

/** Titres et première phrase des descriptions des DemoCard existantes. */
const demos: DemoPreview[] = [
  {
    id: "rh",
    title: "Pipeline RH automatisé",
    description: "Trier des candidatures à la main ne passe pas à l'échelle.",
    Component: RhDemo,
  },
  {
    id: "linkedin",
    title: "Générateur de post LinkedIn",
    description: "Une idée en une phrase, un post prêt à publier : hook, corps structuré et hashtags.",
    Component: LinkedinDemo,
  },
  {
    id: "cv",
    title: "Analyseur de CV instantané",
    description: "Un retour objectif sur un CV en 20 secondes plutôt qu'une relecture subjective.",
    Component: CvDemo,
  },
  {
    id: "email",
    title: "Réponse email pro",
    description: "Répondre vite et bien aux emails délicats, sans y passer 20 minutes.",
    Component: EmailDemo,
  },
  {
    id: "scraper",
    title: "Scraper + résumeur d'URL",
    description: "Une URL entre, une synthèse exploitable sort.",
    Component: ScraperDemo,
  },
  {
    id: "sentiment",
    title: "Sentiment analyzer d'avis",
    description: "Des dizaines d'avis clients, une lecture en 10 secondes.",
    Component: SentimentDemo,
  },
  {
    id: "rgpd",
    title: "Audit RGPD express",
    description: "Un premier diagnostic de conformité en moins d'une minute : traceurs présents dans le code source, solution de gestion du consentement, liens mentions légales et politique de confidentialité.",
    Component: RgpdDemo,
  },
  {
    id: "gtm",
    title: "Moteur de scoring GTM",
    description: "Prioriser sa prospection sur données publiques plutôt qu'à l'intuition.",
    Component: GtmDemo,
  },
];

/** Étude de cas RAG en ouverture, puis les 8 démos live. */
export default function DemoList() {
  return (
    <div className="flex flex-col gap-6">
      <RagShowcase />
      <Orbit
        items={demos}
        label="Démos live"
        detailActionLabel="Essayer la démo"
        getKey={(demo) => demo.id}
        getLabel={(demo) => `${demo.title}. ${demo.description}`}
        renderTile={(demo) => (
          <div>
            <p className="border-b border-border bg-surface px-3 py-2 font-mono text-[11px] text-muted-foreground">{demo.id}_workflow.json</p>
            <div className="flex min-h-[260px] flex-col gap-3 p-4">
              <Workflow aria-hidden="true" className="size-10 shrink-0 text-primary-ink" />
              <h3 className="font-heading text-lg font-semibold leading-6">{demo.title}</h3>
              <p className="text-sm leading-5 text-muted-foreground">{demo.description}</p>
            </div>
          </div>
        )}
        renderDetail={({ id, Component }) => <Component key={id} />}
      />
    </div>
  );
}
