"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

const draft = ["Brancher un agent à ses outils,", "c'est aussi limiter ses accès.", "Je prépare une démo sur ce sujet."];

export default function HermesLinkedin({ phase, moving }: AnimationProps) {
  return (
    <div className="grid h-full min-w-0 content-start grid-rows-[14px_58px_40px_28px] gap-1">
      <p className="font-medium">Brouillon de post</p>
      <div className="rounded border border-border bg-muted px-2 py-1">
        {phase < 3 ? draft.slice(0, Math.min(phase + 1, 3)).map((line) => (
          <motion.p key={line} initial={false} animate={{ x: phase === 0 ? 2 : 0 }} transition={{ duration: moving ? 0.3 : 0 }}>{line}</motion.p>
        )) : <><p>Un agent utile a des accès limités.</p><p>Voici comment je les définis.</p></>}
      </div>
      <div className="rounded border border-border px-2 py-1 text-muted-foreground">
        <p>{phase < 2 ? "Analyse en attente…" : "Analyse : accroche trop longue, raccourcir."}</p>
      </div>
      <p className="text-primary-ink">{phase < 3 ? "Rédaction par l'agent" : phase === 3 ? "Attend ton accord · Alban" : phase === 4 ? "✓ Validé par Alban" : "Publié après validation d'Alban"}</p>
    </div>
  );
}
