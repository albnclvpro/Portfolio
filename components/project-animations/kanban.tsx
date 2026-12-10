"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

export default function Kanban({ phase, moving }: AnimationProps) {
  const done = phase >= 4;
  return (
    <div className="relative grid h-full grid-cols-3 gap-1">
      <div className="min-w-0 rounded bg-muted p-1">
        <p className="mb-1 font-medium">Plan</p>
        <div className="rounded border border-border bg-card p-1">Filtre par catégorie<br /><span className="text-primary-ink">claude</span><br />Plan prêt</div>
        <div className="mt-1 rounded border border-border bg-card p-1">Export CSV<br /><span className="text-primary-ink">codex</span><br />Attend accord</div>
      </div>
      <div className="min-w-0 rounded bg-muted p-1"><p className="font-medium">En cours</p></div>
      <div className="min-w-0 rounded bg-muted p-1">
        <p className="font-medium">Fait</p>
        <div className="absolute bottom-1 left-[calc(66.6667%+4px)] right-1 space-y-1 text-muted-foreground">
          <p>Pagination de l&apos;API</p>
          <p>Fiche produit</p>
        </div>
      </div>
      <motion.div
        initial={false}
        animate={{ x: done ? "100%" : "0%" }}
        transition={{ duration: moving ? 0.7 : 0, ease: "easeInOut" }}
        className="absolute left-1/3 top-5 w-1/3 px-1"
      >
        <div className="rounded border border-primary bg-card p-1">
          <p className="font-medium">Panier : codes promo</p>
          <p className="text-primary-ink">codex</p>
          {!done && <p>Agent actif</p>}
          {!done && <p className="text-muted-foreground">{phase < 2 ? "Read cart.ts" : phase < 3 ? "Edit promo.ts" : "Bash npm test"}</p>}
          <p className="text-primary-ink">{phase < 3 ? "Tests en attente" : "✓ 24 tests"}</p>
          <p className="text-muted-foreground">12 min · 0,42 €</p>
        </div>
      </motion.div>
    </div>
  );
}
