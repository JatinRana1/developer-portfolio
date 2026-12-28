import { SectionLabel } from "@/components/ui/Content";
import { ContactPrompt, ExperienceList } from "@/components/ui/Profile";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/experience", "Developer experience", profile.careerIntroduction);

export default function Experience() {
  return (
    <>
      <header className="page-lead">
        <h1>Experience<span className="text-accent">.</span></h1>
        <p className="intro">{profile.careerIntroduction}</p>
      </header>
      <section className="chapter">
        <SectionLabel index="01" id="development">Software development</SectionLabel>
        <ExperienceList />
      </section>
      <section className="chapter">
        <SectionLabel index="02" id="earlier">Earlier experience</SectionLabel>
        <ExperienceList earlier />
      </section>
      <ContactPrompt />
    </>
  );
}
