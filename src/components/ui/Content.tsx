import type { ReactNode } from "react";

type Children = { children: ReactNode };

export function Container({ children }: Children) {
  return <div className="mx-auto w-full max-w-shell px-4 md:px-6 lg:px-8">{children}</div>;
}

export function Section({ children }: Children) {
  return <section className="py-12 md:py-16 lg:py-24">{children}</section>;
}

export function SectionHeading({ children, page = false }: Children & { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return <Heading>{children}</Heading>;
}

export function TechnologyLabel({ children }: Children) {
  return <span className="inline-flex items-center gap-2 font-mono text-sm text-muted before:size-1.5 before:bg-accent">{children}</span>;
}

export function SectionLabel({ index, id, children }: Children & { index: string; id: string }) {
  return (
    <h2 id={id} className="flex items-center gap-4 font-mono text-xs font-medium tracking-[.12em] uppercase">
      <span className="text-accent">{index} /</span>
      {children}
      <span className="h-px flex-1 bg-divider" />
    </h2>
  );
}
