import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Content";
import { ActionLink } from "@/components/ui/Actions";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

export default function Home() {
  return (
    <>
      <Section>
        <p className="mb-4 flex items-center gap-3 font-mono text-sm text-accent">
          <span className="h-px w-8 bg-current" />Full Stack Developer
        </p>
        <SectionHeading page>Jatin Rana</SectionHeading>
        <p className="mt-4 max-w-[44ch] text-lg leading-8 text-muted md:text-xl">
          I build web applications and write about the engineering decisions behind them.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <ActionLink href="/projects">View projects <ArrowRight size={17} aria-hidden /></ActionLink>
          <ActionLink href="/contact" variant="secondary">Contact</ActionLink>
        </div>
      </Section>
      <section className="pb-16">
        <SectionHeading>Featured project</SectionHeading>
        <ProjectPreview />
      </section>
    </>
  );
}
