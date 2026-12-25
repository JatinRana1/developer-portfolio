import Image from "next/image";
import type { ComponentProps, ReactElement } from "react";
import { ScreenWalkthrough, ProjectMetrics, TechnicalDecision, FeatureList, Callout } from "@/components/case-study/Blocks";
import { CodeSnippet } from "@/components/case-study/CodeSnippet";
import { ScreenshotViewer, DiagramViewer, ImageGallery } from "@/components/case-study/Media";
import { ProjectHero, ProjectNavigation } from "@/components/case-study/ProjectLayout";

function Fence({ children }: { children: ReactElement<{ children: string; className?: string }> }) {
  const { children: code, className } = children.props;
  return <CodeSnippet language={className?.replace(/^language-/, "")} code={code.replace(/\n$/, "")} />;
}

// Markdown lacks dimensions. Keep a reserved frame, and use ScreenshotViewer
// for author-supplied dimensions, captions and zoom.
function MarkdownImage({ src, alt }: { src: string; alt: string }) {
  return (
    <a href={src} className="relative block aspect-video">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-contain" />
    </a>
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    <div tabIndex={0} role="region" aria-label="Scrollable table" className="overflow-x-auto">
      <table {...props} />
    </div>
  );
}

export const components = {
  ProjectHero, ScreenWalkthrough, ScreenshotViewer, DiagramViewer, CodeSnippet,
  ProjectMetrics, TechnicalDecision, FeatureList, Callout, ImageGallery, ProjectNavigation,
  img: MarkdownImage,
  pre: Fence,
  table: Table,
};
