import "server-only";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import type { z } from "zod";
import type { figure, published, section } from "./schema.mjs";
import entries from "./generated/registry.js";

export type Figure = z.infer<typeof figure>;
export type Heading = z.infer<typeof section>;
export type Project = Omit<z.infer<typeof published>, "sections"> & { sections: Heading[] };
type Entry = { project: Project; Body: ComponentType<{ components: object }> };

const registry: Entry[] = entries as Entry[];
export const projects = registry.map(({ project }) => project);

export function getProject(slug: string) {
  const index = registry.findIndex(({ project }) => project.slug === slug);
  if (index === -1) notFound();
  return { ...registry[index], previous: projects[index - 1], next: projects[index + 1] };
}
