import Image from "next/image";
import type { Project } from "@/lib/projects";
import Link from "next/link";
import { ArrowUpRight, ImageIcon, PanelsTopLeft } from "lucide-react";
import { TechnologyLabel } from "./Content";
import type { ReactNode } from "react";

function BrowserFrame({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="preview-stage">
      <div className="browser">
        <div className="flex items-center gap-1.5 border-b border-divider px-4 py-3 text-muted">
          <span className="size-2 rounded-full bg-current opacity-60" />
          <span className="size-2 rounded-full bg-current opacity-45" />
          <span className="size-2 rounded-full bg-current opacity-30" />
          <span className="mx-auto pr-6 font-mono text-xs">{title}</span>
          <PanelsTopLeft size={14} aria-hidden />
        </div>
        {children ?? (
          <div className="flex aspect-[2.4] flex-col items-center justify-center gap-3 text-muted">
            <ImageIcon size={28} strokeWidth={1.4} aria-hidden />
            <span className="font-mono text-xs">Screenshot pending</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectPreview({ project, heading: Heading = "h2" }: { project: Project; heading?: "h2" | "h3" }) {
  const { slug, title, stack, summary, cover } = project;
  return (
    <article className="project group relative">
      <div>
        <TechnologyLabel>{stack.join(" · ")}</TechnologyLabel>
        <Heading className="project-title">{title}</Heading>
        <p className="text-base text-muted lg:text-lg">{summary}</p>
        <Link href={`/projects/${slug}`} className="after:absolute after:inset-0 after:z-10 mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent group-hover:underline underline-offset-4">
          View project<span className="sr-only"> {title}</span> <ArrowUpRight size={17} aria-hidden />
        </Link>
      </div>
      <BrowserFrame title={title}>
        {cover && (
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}
            sizes="(min-width: 768px) 50vw, 90vw" className="h-auto w-full" />
        )}
      </BrowserFrame>
    </article>
  );
}
