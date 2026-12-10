"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Pseudonymisation from "./pseudonymisation";
import Souverain from "./souverain";
import Kanban from "./kanban";

export interface AnimationProps {
  phase: number;
  moving: boolean;
}

const animations = {
  pseudonymisation: {
    Component: Pseudonymisation,
    label: "Exemple fictif : les données identifiantes sont remplacées par des jetons avant l'envoi au modèle IA, puis remises sur le poste dans la réponse.",
  },
  souverain: {
    Component: Souverain,
    label: "Architecture cible sur données fictives : une question traverse la passerelle JWT, les documents autorisés et Ollama dans la PME, puis revient avec ses sources sans passer par le cloud public.",
  },
  kanban: {
    Component: Kanban,
    label: "Tableau fictif : un agent développe une carte, ses 24 tests passent et la carte rejoint la colonne Fait.",
  },
};

export default function ProjectAnimation({ kind }: { kind: keyof typeof animations }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const moving = reducedMotion === false && inView && !paused;
  const { Component, label } = animations[kind];

  useEffect(() => {
    if (!moving) return;
    const timer = window.setInterval(() => setStep((value) => (value + 1) % 6), 1800);
    return () => window.clearInterval(timer);
  }, [moving]);

  return (
    <div ref={ref} className="relative h-[220px] min-w-0 rounded-lg border border-border bg-card p-2">
      <div role="img" aria-label={label} className="h-[158px]">
        <div aria-hidden="true" className="h-full text-[11px] leading-[14px]">
          {/* useInView is false during hydration, matching the static server render. */}
          <Component phase={reducedMotion !== false || !inView ? 5 : step} moving={moving} />
        </div>
      </div>
      <div className="flex h-11 items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <span>Données fictives</span>
        {reducedMotion === false && inView && (
          <button
            type="button"
            aria-label={`${paused ? "Reprendre" : "Mettre en pause"} l'animation ${kind}`}
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
            className="min-h-11 px-2 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {paused ? "Reprendre" : "Pause"}
          </button>
        )}
      </div>
    </div>
  );
}
