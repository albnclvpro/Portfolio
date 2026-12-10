"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

const offers = ["Dev Python, Lyon", "Data engineer, remote", "Commercial, Nice", "Comptable, Lille", "Support, Nantes"];

export default function HermesEmploi({ phase, moving }: AnimationProps) {
  return (
    <div className="grid h-full min-w-0 content-start grid-rows-[14px_56px_72px] gap-1">
      <p className="font-medium">~300 offres lues par jour</p>
      <div className="overflow-hidden rounded bg-muted px-2">
        <motion.div initial={false} animate={{ y: phase === 0 ? -14 : 0 }} transition={{ duration: moving ? 0.6 : 0 }}>
          {offers.map((offer, index) => (
            <p key={offer} className={`h-3.5 truncate ${phase >= 1 ? index < 2 ? "text-primary-ink" : "text-muted-foreground line-through" : "text-muted-foreground"}`}>
              {phase >= 1 && index < 2 ? "✓ " : ""}{offer}
            </p>
          ))}
        </motion.div>
      </div>
      <motion.div initial={false} animate={{ x: phase === 2 ? 3 : 0 }} transition={{ duration: moving ? 0.3 : 0 }} className="mx-1 min-w-0 rounded border border-border px-2 py-1">
        <p className="font-medium">Discord</p>
        <p className="min-h-7">{phase < 2 ? "Tri des offres en cours…" : "Brouillon : candidature Python à Lyon."}</p>
        <p className="text-primary-ink">{phase < 2 ? "Préparation" : phase < 4 ? "Attend ton accord · Alban" : phase === 4 ? "✓ Validé par Alban" : "Envoyé après validation"}</p>
      </motion.div>
    </div>
  );
}
