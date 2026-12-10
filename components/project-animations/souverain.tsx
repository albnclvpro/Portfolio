"use client";

import { motion } from "framer-motion";
import { Cloud } from "lucide-react";
import type { AnimationProps } from ".";

const nodes = [["Passerelle", "JWT"], ["Recherche", "Documents autorisés"], ["Modèle local", "Ollama"]];

export default function Souverain({ phase, moving }: AnimationProps) {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between gap-1 px-1.5">
        <span className="font-medium">Salarié</span>
        <motion.span initial={false} animate={{ x: phase === 0 ? 0 : phase < 4 ? 5 : -5 }} transition={{ duration: moving ? 0.4 : 0 }} className="text-primary-ink">
          {phase < 4 ? "Question →" : "← Réponse + sources"}
        </motion.span>
      </div>
      <div className="flex min-h-0 flex-1 items-center gap-2">
        <div className="min-w-0 flex-1 rounded-lg border border-primary p-2">
          <p className="mb-2 font-medium text-primary-ink">Infrastructure de la PME</p>
          <div className="flex flex-col gap-1">
            {nodes.map(([title, detail], index) => (
              <motion.div key={title} initial={false} animate={{ x: phase === index + 1 ? 3 : 0 }} transition={{ duration: moving ? 0.3 : 0 }} className={`flex flex-wrap justify-between gap-x-2 rounded border px-1.5 py-1 ${phase === index + 1 ? "border-primary bg-primary/10" : "border-border bg-muted"}`}>
                <span>{title}</span><span className="text-muted-foreground">{detail}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="flex w-16 shrink-0 flex-col items-center gap-1 text-center text-muted-foreground">
          <Cloud className="size-6" />
          <span>Cloud public</span>
          <span>Aucun flux</span>
        </div>
      </div>
    </div>
  );
}
