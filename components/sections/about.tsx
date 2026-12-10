import { Briefcase, GraduationCap, Scale, Server, ShieldCheck } from "lucide-react";
import AnimatedIcon, { type IconMovement } from "@/components/animated-icon";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/sections/section-heading";

const timeline = [
  {
    period: "2020 — 2025",
    icon: Server,
    movement: "server" as IconMovement,
    title: "Administrateur systèmes & réseaux",
    detail:
      "Six ans en production, de la PME au groupe de 500 serveurs : Windows et Linux, Azure AD, Fortinet, sauvegardes Veeam immuables, PRA et migrations de datacenter.",
  },
  {
    period: "2025 — janv. 2027",
    icon: GraduationCap,
    movement: "graduation" as IconMovement,
    title: "Spécialisation IA & no-code",
    detail:
      "Formation Oreegami, chef de projet IA & no-code (RNCP niveau 6) : n8n, Make, LLM, RAG, conformité RGPD et AI Act.",
  },
  {
    period: "janv. — oct. 2026",
    icon: Briefcase,
    movement: "briefcase" as IconMovement,
    title: "Responsable IA & automatisation, TalcoLR",
    detail:
      "En alternance. Assistant RAG d'appels d'offres pour les commerciaux : environ 60 % de temps gagné par réponse. Chatbot vocal de rapports de fin d'intervention pour les techniciens.",
  },
];

const pillars = [
  {
    title: "Fiabilité de prod",
    icon: Server,
    movement: "server" as IconMovement,
    detail:
      "Un workflow, ça se surveille, ça se documente et ça prévoit l'échec. Des réflexes hérités de six ans de production.",
  },
  {
    title: "Culture réseau & sécurité",
    icon: ShieldCheck,
    movement: "shield" as IconMovement,
    detail:
      "Webhooks, API, authentification, cloisonnement : je sais ce qui transite, où, et qui y accède.",
  },
  {
    title: "Conformité par défaut",
    icon: Scale,
    movement: "balance" as IconMovement,
    detail:
      "RGPD et AI Act intégrés dès la conception, avec des modèles locaux ou souverains quand les données le demandent.",
  },
];

export default function About() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        index="03"
        kicker="a_propos"
        title="De l'infrastructure aux agents IA."
        description="Avant de construire des agents IA, j'ai passé six ans à maintenir des systèmes en production. J'applique la même exigence à l'IA : cadrer, déployer sur une infrastructure sûre, puis former les équipes."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <ol className="relative flex flex-col gap-8 border-l border-border pl-6">
            {timeline.map((item) => (
              <li key={item.period} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[30.5px] top-1.5 size-2.5 rounded-full border-2 border-background bg-primary"
                />
                <p className="font-mono text-xs text-muted-foreground">
                  {item.period}
                </p>
                <h3 className="mt-1 flex items-start gap-2.5 font-heading text-lg font-semibold tracking-tight">
                  <AnimatedIcon movement={item.movement} className="mt-1">
                    <item.icon className="size-5" />
                  </AnimatedIcon>
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="flex items-center gap-2.5 font-heading text-base font-semibold tracking-tight">
                <AnimatedIcon movement={pillar.movement}>
                  <pillar.icon className="size-5" />
                </AnimatedIcon>
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.detail}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
