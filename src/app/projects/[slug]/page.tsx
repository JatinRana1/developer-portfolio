import { profile } from "@/content/profile";
import { origin } from "@/lib/site";
import type { Metadata } from "next";
import { getProject, projects } from "@/lib/projects";
import { ProjectHero, ProjectNavigation } from "@/components/case-study/ProjectLayout";
import { TableOfContents } from "@/components/case-study/TableOfContents";
import { components } from "@/mdx-components";
import "./study.css";

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  // Cache Components requires a validation param even for a draft-only site.
  if (!projects.length) return [{ slug: "__empty__" }];
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = getProject((await params).slug);
  const { title, description, cover, slug, preview } = project;
  const fullTitle = title + " | " + profile.name;
  const url = origin ? new URL(`/projects/${slug}`, origin) : undefined;
  return {
    title: fullTitle,
    description,
    robots: preview ? { index: false } : undefined,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title: fullTitle, description, type: "article", url,
      images: cover && origin ? [{ url: new URL(cover.src, origin), alt: cover.alt }] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { project, Body, previous, next } = getProject((await params).slug);
  return (
    <article className="study">
      <ProjectHero project={project} />
      <div className="study-grid">
        <TableOfContents sections={project.sections} />
        <div className="prose">
          <Body components={components} />
        </div>
      </div>
      <ProjectNavigation previous={previous} next={next} />
    </article>
  );
}
