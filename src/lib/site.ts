import { siteOrigin } from "./publication.mjs";
import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const origin = siteOrigin(process.env.SITE_URL);

export function pageMetadata(path: string, label: string, description: string): Metadata {
  const title = path === "/" ? `${profile.name} | ${profile.title}` : `${label} | ${profile.name}`;
  const url = origin && new URL(path, origin);
  const images = origin ? [{ url: new URL("/share", origin), alt: profile.name + " · " + profile.title }] : [];
  return {
    title, description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { title, description, type: "website", siteName: profile.name, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
