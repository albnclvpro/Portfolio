"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

const mail = [
  ["Facture", "Rappel le 15"],
  ["Newsletter", "Archivée"],
  ["Invitation", "Sortie proposée samedi"],
];

export default function HermesVieCourante({ phase, moving }: AnimationProps) {
  return (
    <div className="grid h-full min-w-0 content-start grid-rows-[14px_72px_54px] gap-1">
      <p className="font-medium">Tri du courrier</p>
      <div className="rounded bg-muted px-2">
        {mail.map(([title, result], index) => (
          <motion.div key={title} initial={false} animate={{ x: phase === index + 1 ? 3 : 0 }} transition={{ duration: moving ? 0.3 : 0 }} className="grid h-6 grid-cols-[72px_1fr] items-center gap-1">
            <span>{title}</span><span className={phase > index ? "text-primary-ink" : "text-muted-foreground"}>{phase > index ? result : "À trier"}</span>
          </motion.div>
        ))}
      </div>
      <div className="rounded border border-border px-2 py-1">
        <p className="font-medium">Salon Discord</p>
        {phase >= 4 ? <><p>Rappel le 15 · newsletter archivée</p><p className="text-primary-ink">Sortie samedi : à valider par Alban</p></> : <p className="text-muted-foreground">Résumé en préparation…</p>}
      </div>
    </div>
  );
}
