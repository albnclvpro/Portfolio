"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import WorkflowVisualizer from "@/components/demo/workflow-visualizer";
import Reveal from "@/components/reveal";
import ProjectAnimation from "@/components/project-animations";
import Orbit from "@/components/orbit";
import {
  familyApps,
  hermesTeams,
  mainProjects,
  type Project,
} from "@/lib/projects";

function ProjectVisual({ project }: { project: Project }) {
  const { visual } = project;
  if (!visual) return null;
  if (visual.kind === "image") {
    return (
      <div
        className={
          visual.portrait
            ? "flex justify-center"
            : "overflow-hidden rounded-lg border border-border"
        }
      >
        <Image
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          sizes={
            visual.portrait
              ? "220px"
              : "(max-width: 1024px) 100vw, 560px"
          }
          className={
            visual.portrait
              ? "h-auto max-h-96 w-auto rounded-2xl border border-border"
              : "h-auto w-full"
          }
        />
      </div>
    );
  }
  return (
    <WorkflowVisualizer
      workflow={visual.workflow}
      status="idle"
      titleId={`schema-${project.id}`}
      label={visual.label}
    />
  );
}

/** Carte projet : même gabarit « fichier » que les cas concrets. */
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex w-full items-center gap-3 border-b border-border bg-surface px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full border border-border bg-card" />
          <span className="size-2.5 rounded-full border border-border bg-card" />
          <span className="size-2.5 rounded-full border border-border bg-card" />
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground">
          {project.file}
        </span>
        <span className="shrink-0 font-mono text-xs text-primary-ink">
          <span className="sr-only">État : </span>
          {project.status}
        </span>
      </div>

      <div className="border-b border-border bg-surface p-4">
        {project.animation && (
          <div className={project.visual ? "mb-4" : undefined}>
            <ProjectAnimation kind={project.animation} />
          </div>
        )}
        <ProjectVisual project={project} />
        {project.note && (
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {project.note}
          </p>
        )}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6">
        <h3 className="font-heading text-xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <ul
          aria-label="Technologies"
          className="mt-auto flex flex-wrap items-center gap-2 pt-4"
        >
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Grid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {projects.map((project) => (
        <Reveal
          key={project.id}
          className="lg:[&:last-child:nth-child(odd)]:col-span-2"
        >
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}

function ProjectOrbit({ projects, label }: { projects: Project[]; label: string }) {
  return (
    <Orbit
      items={projects}
      label={label}
      getKey={(project) => project.id}
      getLabel={(project) => `${project.title}, ${project.status}, ${project.file}`}
      renderTile={(project, { active, paused }) => (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1 border-b border-border bg-surface px-2 py-2 font-mono text-[11px]">
            <span>{project.file}</span><span className="text-primary-ink">{project.status}</span>
          </div>
          <h3 className="min-h-14 px-2 py-2 font-heading text-base font-semibold leading-5">{project.title}</h3>
          {project.animation ? (
            <ProjectAnimation kind={project.animation} frozen={!active || paused} />
          ) : (
            <div className="flex h-[220px] items-center bg-surface p-2"><div className="w-full"><ProjectVisual project={project} /></div></div>
          )}
        </div>
      )}
      renderDetail={(project) => <ProjectCard project={project} />}
    />
  );
}

export default function Projects() {
  return (
    <div className="flex flex-col gap-16">
      <ProjectOrbit projects={mainProjects} label="Projets principaux" />

      <div>
        <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Agents IA Hermes, une carte par équipe
        </h3>
        <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Des agents qui tournent sur mon serveur, rangés en équipes. Chacun n&apos;a
          que les droits de son rôle, ses outils tournent isolés sans accès aux
          secrets, et tout envoi, publication, achat ou suppression attend ma
          validation sur Discord.
        </p>
        <figure className="mt-8 max-w-4xl">
          <div className="overflow-hidden rounded-lg border border-border">
            <Image
              src="/projects/hermes-agents.png"
              width={1600}
              height={985}
              alt="Hermes Desktop, page Agents : liste des agents (analyste, automaticien, candidatures, chef-de-projet, coach-entretiens, courrier, juriste-dpo, linkedin, prospection…)."
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            Capture de Hermes Desktop, la console des agents. Adresses réseau masquées.
          </figcaption>
        </figure>
        <div className="mt-8">
          <ProjectOrbit projects={hermesTeams} label="Équipes Hermes" />
        </div>
      </div>

      <div>
        <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Applications pour la famille
        </h3>
        <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Deux applications nées d&apos;un besoin réel à la maison. Elles sont
          présentées ici sur leurs comptes de démonstration seulement.
        </p>
        <div className="mt-8">
          <Grid projects={familyApps} />
        </div>
      </div>
    </div>
  );
}
