import { profile } from "@/content/profile";
import { origin, pageMetadata } from "@/lib/site";
import { ContactPrompt, ExperienceList, Expertise, ResumeDownload } from "@/components/ui/Profile";
import { projects } from "@/lib/projects";
import { ArrowRight } from "lucide-react";
import { ActionLink } from "@/components/ui/Actions";
import { SectionLabel } from "@/components/ui/Content";
import { LayerDrawing } from "@/components/ui/LayerDrawing";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

export const metadata = pageMetadata("/", profile.title, profile.summary);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: origin,
  sameAs: [profile.linkedinUrl, profile.githubUrl],
};

export default function Home() {
  const featured = projects.filter((project) => project.featured);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <section className="hero" aria-labelledby="identity">
        <div className="hero-copy">
          <h1 id="identity">{profile.name}<span className="ml-[.04em] text-accent" aria-hidden>.</span></h1>
          <p className="role">{profile.title}</p>
          <p className="intro"><span className="mb-2 block font-medium text-ink">{profile.headline}</span> {profile.summary}</p>
          <div className="mt-8 flex flex-wrap items-start gap-3">
            <ActionLink href="/projects">
              Explore projects <ArrowRight size={17} aria-hidden />
            </ActionLink>
            <ResumeDownload />
          </div>
        </div>
        <LayerDrawing />
      </section>
      {featured.length > 0 && (
        <section className="pb-16 lg:pb-24" aria-labelledby="featured">
          <SectionLabel id="featured" index="01">
            Featured {featured.length === 1 ? "project" : "projects"}
          </SectionLabel>
          {featured.map((project) => <ProjectPreview heading="h3" key={project.slug} project={project} />)}
        </section>
      )}
      <section className="chapter">
        <SectionLabel id="work" index="02">Selected experience</SectionLabel>
        <ExperienceList compact />
        <ActionLink href="/experience" variant="text">Full experience <ArrowRight size={16} aria-hidden /></ActionLink>
      </section>
      <section className="chapter">
        <SectionLabel id="expertise" index="03">Engineering expertise</SectionLabel>
        <div className="split mt-9">
          <div>
            <h3>Currently learning</h3>
            <p className="reading my-4">{profile.learning}</p>
            <ActionLink href="/about" variant="text">More about me <ArrowRight size={16} aria-hidden /></ActionLink>
          </div>
          <Expertise compact />
        </div>
      </section>
      <ContactPrompt />
    </>
  );
}
