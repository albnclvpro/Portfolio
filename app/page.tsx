import SiteHeader from "@/components/site-header";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import CvOrbital from "@/components/sections/cv-orbital";
import Stack from "@/components/sections/stack";
import Contact from "@/components/sections/contact";
import SectionHeading from "@/components/sections/section-heading";
import Cases from "@/components/sections/cases";
import Projects from "@/components/sections/projects";
import DemoList from "@/components/demo/demo-list";
import SiteFooter from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Aller au contenu
      </a>
      <SiteHeader />

      <main id="contenu" className="flex-1">
        <Hero />

        <section id="realisations" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
            <SectionHeading
              index="01"
              kicker="realisations"
              title="Ce que j'ai construit et ce qui tourne."
              description="Chaque carte donne l'état réel du projet. Les captures sont faites sur des données simulées ou de démonstration ; sans capture, un schéma montre le principe."
            />
            <Projects />
          </div>
        </section>

        <section id="demos" className="scroll-mt-16 border-t border-border bg-surface">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
            <SectionHeading
              index="02"
              kicker="demos_live"
              title="Des automatisations que vous pouvez tester, là, maintenant."
              description="Chaque démo est branchée sur un vrai workflow n8n : votre input part en webhook, le schéma s'anime pendant l'exécution, le résultat revient en JSON. En ouverture, une étude de cas sur le RAG documentaire."
            />
            <DemoList />
          </div>
        </section>

        <section id="a-propos" className="scroll-mt-16 border-t border-border">
          <About />
        </section>

        <section id="cv" className="scroll-mt-16 border-t border-border bg-surface">
          <CvOrbital />
        </section>

        <section id="cas" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
            <SectionHeading
              index="05"
              kicker="cas_concrets"
              title="Comment je travaille, cas par cas."
              description="Sept cas, du service en production à la maquette. Chaque fiche montre le principe en schéma, ce qui reste sous contrôle humain, et son état réel."
            />
            <Cases />
          </div>
        </section>

        <section id="stack" className="scroll-mt-16 border-t border-border bg-surface">
          <Stack />
        </section>

        <section id="contact" className="scroll-mt-16 border-t border-border">
          <Contact />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
