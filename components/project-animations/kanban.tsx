"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

export default function Kanban({ phase, moving }: AnimationProps) {
  const done = phase >= 4;
  return (
    <div className="relative grid h-full grid-cols-3 gap-1">
      <div className="min-h-0 min-w-0 rounded bg-muted p-1">
        <p className="mb-1 font-medium">Plan</p>
        <div className="rounded border border-border bg-card p-1">
          <p title="Filtre par catégorie" className="line-clamp-2">Filtre par catégorie</p>
          <p className="text-primary-ink">claude</p>
          <p className="truncate">Plan prêt</p>
        </div>
        <div className="mt-1 rounded border border-border bg-card p-1">
          <p title="Export CSV" className="truncate">Export CSV</p>
          <p className="text-primary-ink">codex</p>
          <p title="Attend accord" className="truncate">Attend accord</p>
        </div>
      </div>
      <div className="min-h-0 min-w-0 rounded bg-muted p-1"><p className="font-medium">En cours</p></div>
      <div className="grid min-h-0 min-w-0 grid-rows-[14px_80px_20px_20px] gap-1 rounded bg-muted p-1">
        <p className="font-medium">Fait</p>
        {/* Reserve the arrival area even while the agent is in progress. */}
        <div />
        <p title="Pagination de l'API" className="truncate rounded border border-border bg-card px-1 py-0.5 text-muted-foreground">Pagination de l&apos;API</p>
        <p title="Fiche produit" className="truncate rounded border border-border bg-card px-1 py-0.5 text-muted-foreground">Fiche produit</p>
      </div>
      <motion.div
        initial={false}
        animate={{ x: done ? "calc(100% + 4px)" : "calc(0% + 0px)" }}
        transition={{ duration: moving ? 0.7 : 0, ease: "easeInOut" }}
        className="absolute left-[calc((100%+4px)/3)] top-[22px] w-[calc((100%-8px)/3)] px-1"
      >
        <div className={`rounded border border-primary bg-card p-1 ${done ? "h-20" : ""}`}>
          <p title="Panier : codes promo" className="line-clamp-3 font-medium">Panier : codes promo</p>
          <p className="text-primary-ink">codex</p>
          {!done && <p>Agent actif</p>}
          {!done && <p className="truncate text-muted-foreground">{phase < 2 ? "Read cart.ts" : phase < 3 ? "Edit promo.ts" : "Bash npm test"}</p>}
          <p className="truncate text-primary-ink">{phase < 3 ? "Tests en attente" : "✓ 24 tests"}</p>
          {!done && <p className="truncate text-muted-foreground">12 min · 0,42 €</p>}
        </div>
      </motion.div>
    </div>
  );
}
