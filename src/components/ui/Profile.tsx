import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/content/profile";
import { ActionLink } from "./Actions";

export function ResumeDownload() {
  if (!profile.resumePath || !existsSync(join(process.cwd(), "public", profile.resumePath))) return null;
  return (
    <a href={profile.resumePath} download className="inline-flex min-h-11 items-center gap-2 rounded-control border border-control px-4 text-sm hover:text-accent">
      <FileText size={16} aria-hidden /> Download résumé (PDF)
    </a>
  );
}

export function ExperienceList({ earlier = false, compact = false }) {
  const roles = earlier ? profile.earlier : profile.development;
  return (
    <ol className="timeline">
      {roles.map((role) => (
        <li key={role.company} className="split">
          <div className="period">
            {role.start} – {role.end ?? "Present"}
            <div className="mt-2 text-muted">{role.location}</div>
          </div>
          <div>
            <h3>{role.title}</h3>
            <p className="mt-1 font-medium text-accent">{role.company}</p>
            {role.promotion && <p className="mt-2 text-sm text-muted">{role.promotion}</p>}
            <p className="reading mt-5">{role.summary}</p>
            {!compact && role.contributions.length > 0 && (
              <dl className="mt-7 space-y-5">
                {role.contributions.map(([topic, text]) => (
                  <div key={topic}>
                    <dt className="font-semibold">{topic}</dt>
                    <dd className="reading mt-1">{text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {role.recognition && <p className="mt-5 border-l-2 border-accent pl-4">{role.recognition}</p>}
            <p className="mt-6 font-mono text-sm leading-6 text-muted">{role.tools.join(" · ")}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Expertise({ compact = false }) {
  return (
    <dl className={compact ? "skills" : "skills full"}>
      {profile.domains.map(({ name, skills }) => (
        <div key={name}>
          <dt className="font-semibold">{name}</dt>
          <dd className="mt-2 leading-7 text-muted">{(compact ? skills.slice(0, 3) : skills).join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactPrompt() {
  return (
    <div className="split items-center border-t border-divider py-12 lg:py-16">
      <p className="kicker">Contact</p>
      <div>
        <h2>Let’s talk about your project.</h2>
        <ActionLink href="/contact" variant="text">Get in touch <ArrowUpRight size={16} aria-hidden /></ActionLink>
      </div>
    </div>
  );
}
