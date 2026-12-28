import { sitemapPaths } from "@/lib/publication.mjs";
import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { origin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  const paths = sitemapPaths(projects);
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
