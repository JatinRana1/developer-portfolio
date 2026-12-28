import Image from "next/image";
import { ActionLink } from "@/components/ui/Actions";
import { SectionLabel } from "@/components/ui/Content";
import { ContactPrompt, Expertise, ResumeDownload } from "@/components/ui/Profile";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/about", "About", `Meet ${profile.name}, a ${profile.title} in ${profile.location}. Explore engineering interests, technical skills and education.`);

export default function About() {
  return (
    <>
      <header className="page-lead split items-start">
        <div>
          <h1>About me<span className="text-accent">.</span></h1>
          <p className="period mt-5">{profile.location}</p>
          {profile.photo && <Image {...profile.photo} alt={profile.name} className="mt-6 max-w-56 rounded-control" />}
        </div>
        <div>
          <p className="lead-copy">I’m {profile.name}, a {profile.title}.</p>
          <p className="reading mt-5">{profile.summary}</p>
          <p className="reading my-5">{profile.interests}</p>
          <div className="flex flex-wrap gap-4">
            <ActionLink href="/experience" variant="text">View my experience</ActionLink>
            <ResumeDownload />
          </div>
        </div>
      </header>
      <section className="chapter">
        <SectionLabel index="01" id="practice">Engineering practice</SectionLabel>
        <div className="practice">
          <div>
            <h3>Professional work</h3>
            <p>{profile.work}</p>
          </div>
          <div>
            <h3>Project work</h3>
            <p>{profile.projects}</p>
            <ActionLink href="/projects" variant="text">Explore projects</ActionLink>
          </div>
          <div>
            <h3>Currently learning</h3>
            <p>{profile.learning}</p>
          </div>
        </div>
        <Expertise />
      </section>
      <section className="chapter">
        <SectionLabel index="02" id="education">Education</SectionLabel>
        {profile.education.map(({ institution, degree, details }) => (
          <div className="split mt-9" key={degree}>
            <p className="period">{details}</p>
            <div><h3>{degree}</h3><p className="reading mt-2">{institution}</p></div>
          </div>
        ))}
      </section>
      {profile.earlier.filter((role) => role.recognition).map((role) => (
        <section key={role.company} className="chapter">
          <SectionLabel index="03" id="recognition">Recognition</SectionLabel>
          <div className="split mt-9">
            <p className="period">{role.title}</p>
            <div><h3>{role.recognition}</h3><p className="reading mt-2">{role.company}</p></div>
          </div>
        </section>
      ))}
      <ContactPrompt />
    </>
  );
}
