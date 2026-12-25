import { Section, SectionHeading } from "@/components/ui/Content";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <Section>
      <SectionHeading page>Projects</SectionHeading>
      <ProjectPreview />
    </Section>
  );
}
