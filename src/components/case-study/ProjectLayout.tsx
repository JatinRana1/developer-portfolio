import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { TechnologyLabel } from "@/components/ui/Content";
import { ScreenshotViewer } from "./Media";

export function ProjectHero({ project }: { project: Project }) {
  const { title, description, category, stack, cover, projectStatus, startDate, endDate } = project;
  const links = [
    ["GitHub", project.githubUrl],
    ["Live demo", project.liveDemoUrl],
    ["Video demo", project.demoUrl],
  ];
  return (
    <header className="border-b border-divider pb-12 lg:pb-16">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
        <Link className="inline-flex min-h-11 items-center hover:text-accent" href="/projects">Projects</Link>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page" className="text-ink">{title}</span>
      </nav>
      <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_16rem] lg:gap-12">
        <div>
          <p className="eyebrow text-accent">{project.preview ? "Project preview" : "Case study"}</p>
          <h1 className="mt-4">{title}</h1>
          <p className="mt-5 max-w-[50ch] text-lg text-muted">{description}</p>
          {links.some(([, url]) => url) && (
            <div className="mt-4 flex flex-wrap gap-x-6">
              {links.map(([name, url]) => url && (
                <a key={name} className="study-link" href={url}>{name}<ArrowUpRight size={16} aria-hidden /></a>
              ))}
            </div>
          )}
        </div>
        <dl className="grid content-start gap-5 border-l border-divider pl-6">
          <div><dt className="eyebrow">Category</dt><dd>{category}</dd></div>
          <div><dt className="eyebrow">Technology</dt><dd className="flex flex-wrap gap-x-4">
            {stack.map((item) => <TechnologyLabel key={item}>{item}</TechnologyLabel>)}
          </dd></div>
          {projectStatus && <div><dt className="eyebrow">Status</dt><dd>{projectStatus}</dd></div>}
          {startDate && <div><dt className="eyebrow">Started</dt><dd><time>{startDate}</time></dd></div>}
          {endDate && <div><dt className="eyebrow">Ended</dt><dd><time>{endDate}</time></dd></div>}
        </dl>
      </div>
      {cover && <ScreenshotViewer eager {...cover} />}
    </header>
  );
}

type Neighbor = Pick<Project, "title" | "slug">;

export function ProjectNavigation({ previous, next }: { previous?: Neighbor; next?: Neighbor }) {
  return (
    <nav aria-label="Project navigation" className="border-t border-divider py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        {previous && <Link className="study-link" href={`/projects/${previous.slug}`}>
          <ArrowLeft size={16} aria-hidden /> Previous · {previous.title}
        </Link>}
        {next && <Link className="study-link sm:ml-auto" href={`/projects/${next.slug}`}>
          Next · {next.title} <ArrowRight size={16} aria-hidden />
        </Link>}
      </div>
      <Link className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-accent" href="/projects">
        <ArrowLeft size={16} aria-hidden /> Back to projects
      </Link>
    </nav>
  );
}
