import AnimatedIcon, { type IconMovement } from "@/components/animated-icon";
import { Bot, Code2, Database, Scale, Server, ShieldCheck, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/sections/section-heading";

const categories = [
  {
    name: "automatisation",
    icon: Workflow,
    movement: "workflow" as IconMovement,
    tools: ["n8n (avancé)", "Make", "API REST", "Webhooks", "MCP"],
  },
  {
    name: "ia_&_llm",
    icon: Bot,
    movement: "bot" as IconMovement,
    tools: ["Claude", "GPT", "Gemini", "Mistral", "RAG", "Supabase + pgvector"],
  },
  {
    name: "dev_assiste_par_ia",
    icon: Code2,
    movement: "code" as IconMovement,
    tools: ["Claude Code", "Codex", "Next.js", "TypeScript", "Rust"],
  },
  {
    name: "data_&_outils",
    icon: Database,
    movement: "data" as IconMovement,
    tools: ["Airtable", "Notion", "Google Sheets", "Supabase"],
  },
  {
    name: "heritage_infra",
    icon: Server,
    movement: "server" as IconMovement,
    tools: ["Windows / Linux", "Azure AD", "Fortinet", "Veeam", "réseaux"],
  },
  {
    name: "conformite",
    icon: Scale,
    movement: "balance" as IconMovement,
    tools: ["RGPD", "EU AI Act", "privacy by design"],
  },
];

export default function Stack() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        index="06"
        kicker="stack_methodes"
        title="Outils et méthodes."
        description="Le bon outil pour le bon problème — et des workflows pensés pour durer : versionnés, documentés, monitorés."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Reveal key={category.name} delay={index * 0.05}>
            <div className="h-full rounded-xl border border-border bg-card p-5">
              <p className="flex items-center gap-2.5 font-mono text-xs text-muted-foreground">
                <AnimatedIcon movement={category.movement}>
                  <category.icon className="size-5" />
                </AnimatedIcon>
                <span className="text-primary-ink">/</span> {category.name}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {category.tools.map((tool) => (
                  <Badge
                    key={tool}
                    variant="secondary"
                    className="font-mono text-[11px]"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <p className="mt-8 flex items-start gap-2.5 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          <AnimatedIcon movement="shield" className="mt-0.5">
            <ShieldCheck className="size-4" />
          </AnimatedIcon>
          Chaque automatisation manipulant des données personnelles est conçue
          en conformité RGPD (minimisation, registre, durées de conservation) et
          évaluée au regard de l&apos;EU AI Act — y compris les démos de ce site :
          aucune base de données, aucun traceur, et les entrées servent
          uniquement à m&apos;alerter qu&apos;une démo a été testée.
        </p>
      </Reveal>
    </div>
  );
}
