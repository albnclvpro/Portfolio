"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

const labels = ["Texte sur le poste", "Détection des identifiants", "Remplacement par des jetons", "Envoi du texte masqué", "Réponse avec des jetons", "Valeurs remises sur le poste"];

export default function Pseudonymisation({ phase, moving }: AnimationProps) {
  const masked = phase >= 2 && phase <= 4;
  const highlight = phase === 1;
  const valueClass = highlight ? "rounded bg-primary/15 text-primary-ink" : "";

  return (
    <div className="flex h-full flex-col gap-2">
      <p className="font-medium text-primary-ink">{labels[phase]}</p>
      <motion.div
        initial={false}
        animate={{ x: phase === 3 ? 8 : 0 }}
        transition={{ duration: moving ? 0.4 : 0 }}
        className="mx-2 min-h-[64px] rounded border border-border bg-muted p-2 font-mono leading-5"
      >
        {phase >= 4 ? "Réponse : " : ""}
        <span className={valueClass}>{masked ? "[PATIENT_1]" : "Mme Martin"}</span>, née le{" "}
        <span className={valueClass}>{masked ? "[DATE_1]" : "12/03/1961"}</span>,{" "}
        <span className={valueClass}>{masked ? "[ADRESSE_1]" : "4 rue des Lilas, Lyon"}</span>
      </motion.div>
      <div className="flex items-center justify-between gap-2">
        <div className="rounded border border-border p-2">Poste local<br /><span className="text-muted-foreground">Table chiffrée</span></div>
        <motion.span initial={false} animate={{ x: phase === 3 ? 6 : phase === 4 ? -6 : 0 }} transition={{ duration: moving ? 0.4 : 0 }} className="text-primary-ink">
          {phase === 4 ? "← jetons" : "jetons →"}
        </motion.span>
        <div className={`rounded border p-2 ${phase === 3 || phase === 4 ? "border-primary text-primary-ink" : "border-border"}`}>Modèle IA</div>
      </div>
    </div>
  );
}
