import { ArrowUpRight, MapPin } from "lucide-react";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { ResumeDownload } from "@/components/ui/Profile";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/contact", "Contact", `Contact ${profile.name}, ${profile.title} based in ${profile.location}, by email or connect on LinkedIn and GitHub.`);

export default function Contact() {
  return (
    <section className="page-lead">
      <p className="kicker mb-6">Contact</p>
      <h1>Get in touch<span className="text-accent">.</span></h1>
      <p className="intro">Have a project in mind or a question about my work? Send me an email.</p>
      <div className="split mt-12 border-t border-divider pt-10 lg:mt-20">
        <div>
          <p className="flex items-center gap-2"><MapPin size={18} aria-hidden className="text-accent" />{profile.location}</p>
          {profile.availability && <p className="reading mt-3">{profile.availability}</p>}
        </div>
        <div>
          <h2 className="kicker mb-3">Email</h2>
          <a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyEmail email={profile.email} />
          <div className="mt-10 mb-6">
            {[["LinkedIn", profile.linkedinUrl], ["GitHub", profile.githubUrl]].map(([label, url]) => (
              <a className="flex items-center justify-between border-t border-divider py-5 text-lg font-medium hover:text-accent" key={label} href={url}>
                {label}<ArrowUpRight aria-hidden className="text-accent" />
              </a>
            ))}
          </div>
          <ResumeDownload />
        </div>
      </div>
    </section>
  );
}
