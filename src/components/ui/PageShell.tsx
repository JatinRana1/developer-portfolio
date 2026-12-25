import { ActionLink } from "./Actions";
import { Section, SectionHeading } from "./Content";

export function PageShell({ title, message }: { title: string; message: string }) {
  return (
    <Section>
      <SectionHeading page>{title}</SectionHeading>
      <p className="my-6 max-w-reading text-lg text-muted">{message}</p>
      <ActionLink href="/projects" variant="text">View projects</ActionLink>
    </Section>
  );
}
