import { projects } from "@/lib/projects";
import { ArrowRight, FileText } from "lucide-react";
import { ActionLink } from "@/components/ui/Actions";
import { SectionLabel } from "@/components/ui/Content";
import { LayerDrawing } from "@/components/ui/LayerDrawing";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

export default function Home() {
  const featured = projects.filter((project) => project.featured);
  return (
    <>
      <section className="hero" aria-labelledby="identity">
        <div className="hero-copy">
          <h1 id="identity">Jatin Rana<span className="ml-[.04em] text-accent" aria-hidden>.</span></h1>
          <p className="role">Full Stack Developer</p>
          <p className="intro">
            I build web applications from the database to the interface.
            Here’s a closer look at the decisions behind my work.
          </p>
          <div className="mt-8 flex flex-wrap items-start gap-3">
            <ActionLink href="/projects">
              Explore projects <ArrowRight size={17} aria-hidden />
            </ActionLink>
            <details className="resume">
              <summary className="flex min-h-11 items-center gap-2 rounded-control border border-control px-4 text-sm font-medium hover:bg-surface">
                <FileText size={16} aria-hidden /> Résumé
              </summary>
              <p className="absolute mt-2 text-sm text-muted">PDF pending</p>
            </details>
          </div>
        </div>
        <LayerDrawing />
      </section>
      {featured.length > 0 && (
        <section className="pb-16 lg:pb-24" aria-labelledby="featured">
          <SectionLabel id="featured" index="01">
            Featured {featured.length === 1 ? "project" : "projects"}
          </SectionLabel>
          {featured.map((project) => <ProjectPreview key={project.slug} project={project} />)}
        </section>
      )}
    </>
  );
}
