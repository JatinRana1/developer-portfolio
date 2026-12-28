import { pageMetadata } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Section, SectionHeading } from "@/components/ui/Content";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

export const metadata = pageMetadata("/projects", "Projects", "Explore software projects through product screenshots, architecture diagrams, source excerpts and testing evidence.");

export default function Projects() {
  return (
    <Section>
      <SectionHeading page>Projects</SectionHeading>
      <p className="intro">Follow a feature from the interface to the database, with source excerpts and tests along the way.</p>
      {projects.map((project) => <ProjectPreview key={project.slug} project={project} />)}
    </Section>
  );
}
