import { execFileSync } from "node:child_process";
import { readFileSync, watch } from "node:fs";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["highlight.js"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

function generate() {
  execFileSync(process.execPath, ["scripts/generate.mjs"], { stdio: "inherit" });
}

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) generate();
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    let timer: NodeJS.Timeout;
    watch("src/content/projects", { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          generate();
        } catch {
          console.error("Fix the content error above and save again.");
        }
      }, 150);
    }).unref();
  }
  // Cache Components can stream a 200 before notFound() runs. Reject
  // unknown project paths before the production dynamic route is matched.
  if (phase === PHASE_PRODUCTION_BUILD) {
    const slugs: string[] = JSON.parse(readFileSync("src/lib/projects/generated/slugs.json", "utf8"));
    return {
      ...nextConfig,
      async rewrites() {
        return {
          beforeFiles: [{
            source: `/projects/:slug((?!(?:${slugs.join("|")})/?$)[^/]+)`,
            destination: "/404",
          }],
          afterFiles: [],
          fallback: [],
        };
      },
    };
  }
  return nextConfig;
}
