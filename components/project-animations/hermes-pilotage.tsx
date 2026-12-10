"use client";

import { motion } from "framer-motion";
import type { AnimationProps } from ".";

const days = ["Lun", "Mar", "Mer", "Jeu", "Ven"];

export default function HermesPilotage({ phase, moving }: AnimationProps) {
  return (
    <div className="grid h-full min-w-0 content-start grid-rows-[50px_48px_40px] gap-1">
      <div className="grid grid-cols-5 gap-1">
        {days.map((day, index) => (
          <motion.div key={day} initial={false} animate={{ y: phase === index ? 0 : 1 }} transition={{ duration: moving ? 0.25 : 0 }} className={`min-w-0 rounded py-1 text-center ${phase === index || phase === 5 ? "bg-primary/10 text-primary-ink" : "bg-muted text-muted-foreground"}`}>
            <p className="font-medium">{day}</p>
            <p className="h-3.5">{index === 0 ? "Brief" : index === 4 ? "Bilan" : ""}</p>
            <p className="whitespace-nowrap">Décisions</p>
          </motion.div>
        ))}
      </div>
      <div className="rounded border border-border px-2 py-1">
        <p className="font-medium">Fiche projet : portail de démo</p>
        <p className="text-muted-foreground">En sommeil depuis 21 jours</p>
      </div>
      <div className="rounded bg-muted px-2 py-1">
        <p>Agent : relancer ou archiver ?</p>
        <p className="text-primary-ink">{phase === 5 ? "Alban décide : relancer" : "Décision humaine : Alban"}</p>
      </div>
    </div>
  );
}
