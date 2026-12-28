import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { origin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  const paths = ["/", "/projects", "/experience", "/about", "/contact",
    ...projects.filter(({ preview }) => !preview).map(({ slug }) => `/projects/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
