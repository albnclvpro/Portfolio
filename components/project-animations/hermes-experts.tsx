"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

const experts = ["Juriste DPO", "Sécurité", "Automaticien"];

export default function HermesExperts({ phase, moving }: AnimationProps) {
  return (
    <div className="grid h-full min-w-0 content-start grid-rows-[40px_42px_64px] gap-1">
      <div className="rounded border border-border px-2 py-1">
        <p className="font-medium">Question de l&apos;équipe → experts</p>
        <p>Combien de temps garder un CV reçu ?</p>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {experts.map((expert, index) => (
          <motion.div key={expert} initial={false} animate={{ y: phase === 1 && index === 0 ? -2 : 0 }} transition={{ duration: moving ? 0.3 : 0 }} className={`min-w-0 rounded border px-1 py-1 text-center ${index === 0 && phase >= 1 ? "border-primary bg-primary/10 text-primary-ink" : "border-border bg-muted text-muted-foreground"}`}>
            <p>{expert}</p><p>{index === 0 && phase >= 1 ? "Avis" : "En veille"}</p>
          </motion.div>
        ))}
      </div>
      <motion.div initial={false} animate={{ x: phase === 5 ? -3 : 0 }} transition={{ duration: moving ? 0.3 : 0 }} className="mx-1 rounded border border-border px-2 py-1">
        <p className="font-medium text-primary-ink">{phase >= 4 ? "Retour à l'équipe · avis fictif" : "Avis fictif du juriste DPO"}</p>
        <p>{phase < 2 ? "Analyse de la demande…" : "2 ans max après le dernier contact, puis suppression."}</p>
      </motion.div>
    </div>
  );
}
