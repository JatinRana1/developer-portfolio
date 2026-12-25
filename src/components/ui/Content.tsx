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
  return <span className="border-l-2 border-accent pl-3 font-mono text-sm text-muted">{children}</span>;
}
