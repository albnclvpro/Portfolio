"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const positioning = ["Consultant intégration IA", "Socle infra", "Montpellier · hybride ou télétravail"];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { type: "spring" as const, duration: 0.8, bounce: 0, delay },
        };

  // Candidats LCP (titre, paragraphe) : transform uniquement, jamais
  // d'opacité 0 — sinon le Largest Contentful Paint attend l'hydratation JS.
  const slideUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { y: 24 },
          animate: { y: 0 },
          transition: { type: "spring" as const, duration: 0.8, bounce: 0, delay },
        };

  return (
    <section
      aria-label="Introduction"
      className="relative flex flex-col justify-center overflow-hidden"
    >
      {/* Grille de fond, discrète, rappel des canvas n8n */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 pt-24 sm:pb-20 sm:pt-36">
        <motion.p
          {...fadeUp(0)}
          className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted-foreground sm:text-sm"
        >
          {positioning.map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              {i > 0 && (
                <span aria-hidden className="text-border">
                  |
                </span>
              )}
              <span className={i === 0 ? "text-primary-ink" : undefined}>{item}</span>
            </span>
          ))}
        </motion.p>

        <motion.h1
          {...slideUp(0.1)}
          className="max-w-4xl text-balance font-heading text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          J&apos;intègre l&apos;IA dans vos équipes, sur
          <span className="text-primary"> une infrastructure sûre</span>.
        </motion.h1>

        <motion.p
          {...slideUp(0.2)}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Je cadre le besoin avec l&apos;équipe, je déploie sur une infrastructure
          maîtrisée (modèles locaux ou souverains, zéro rétention, RGPD dès la
          conception), puis je forme les utilisateurs. Avant l&apos;IA, six ans
          d&apos;administration systèmes et réseaux en production.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#realisations"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Voir mes réalisations
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-medium transition-colors hover:bg-secondary"
          >
            Me contacter
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <motion.p
          {...fadeUp(0.4)}
          className="mt-10 flex items-center gap-2 font-mono text-xs text-muted-foreground"
        >
          <span aria-hidden className="size-2 rounded-full bg-primary motion-safe:animate-pulse" />
          Disponible en CDI dès février 2027
        </motion.p>
      </div>
    </section>
  );
}
