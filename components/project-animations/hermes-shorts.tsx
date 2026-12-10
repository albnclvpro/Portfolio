"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

const claims = ["Le tri est local", "Les droits sont limités", "Tout est infaillible"];

export default function HermesShorts({ phase, moving }: AnimationProps) {
  return (
    <div className="grid h-full min-w-0 content-start grid-rows-[28px_28px_54px_28px] gap-1">
      <p className="font-medium">Idée de vidéo : comment un agent trie des documents</p>
      <div className="text-muted-foreground"><p>Source 1 : note d&apos;atelier fictive</p><p>Source 2 : fiche technique fictive</p></div>
      <div className="rounded bg-muted px-2">
        {claims.map((claim, index) => (
          <motion.p key={claim} initial={false} animate={{ x: phase === index + 1 ? 2 : 0 }} transition={{ duration: moving ? 0.25 : 0 }} className="flex h-[18px] items-center justify-between gap-1">
            <span className={index === 2 && phase >= 3 ? phase === 3 ? "text-muted-foreground line-through" : "text-muted-foreground" : ""}>{index === 2 && phase >= 4 ? "Affirmation retirée" : claim}</span>
            <span className="shrink-0 text-primary-ink">{index === 2 ? phase >= 4 ? "Retirée" : phase >= 3 ? "✗ Source introuvable" : "À vérifier" : phase > index ? "✓" : "À vérifier"}</span>
          </motion.p>
        ))}
      </div>
      <p className="text-primary-ink">{phase < 4 ? "Vérification avant montage" : "Prête pour le montage, après validation d'Alban"}</p>
    </div>
  );
}
