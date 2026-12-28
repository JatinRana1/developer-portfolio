# Portfolio architecture

## Repository baseline

The portfolio uses Next.js 16.5.3 App Router, React 19.3.1, strict TypeScript, npm and Tailwind CSS 4 via Turbopack. The root layout loads Geist Sans and Mono. Cache Components and partial prefetching remain enabled. Use Node 22.13+ for the optional pinned diagram CLI. Run npm test for registry validation.

## File ownership

| Path | Responsibility |
| --- | --- |
| `src/app/layout.tsx`, `globals.css` | Shared document, fonts, theme tokens, navigation, footer and metadata defaults |
| `src/app/page.tsx` | Home at `/` |
| `src/app/projects/page.tsx` | Index at `/projects` |
| `src/app/projects/[slug]/page.tsx` | Shared study at `/projects/stockflow` and future slugs |
| `src/app/{experience,about,contact}/page.tsx` | Three sibling routes matching directory names |
| `src/app/{not-found.tsx,sitemap.ts,robots.ts}` | Missing pages and crawler discovery |
| `src/components/{layout,ui,projects,case-study}/` | [Component contracts](COMPONENTS.md) |
| `src/content/profile.ts` | Approved biography, roles, skills and public links |
| `src/content/projects/<slug>/` | MDX article and Mermaid source files |
| `src/lib/projects/` | Server-only registry, validation and published lookups |
| `src/mdx-components.tsx` | Shared MDX element mappings |
| `public/projects/<slug>/` | Approved images and generated SVGs only |
| `scripts/`, `tests/` | Content checks, diagram generation and regression tests |

## Build and rendering

1. Compile with `@mdx-js/mdx` directly so YAML validation and the heading extraction plugin run in one preparation process. Compile trusted local files only. Discover src/content/projects/*/index.mdx before development and production builds. The Next config runs `scripts/generate.mjs` and watches content in development. The ignored `src/lib/projects/generated/` directory contains server modules, a registry of explicit imports and the production slug list. Run `npm run content` before standalone checks on a fresh checkout. No manual registration or page edits are required. Never construct filesystem paths from URL input.
2. Validate [metadata and headings](CONTENT_SCHEMA.md) before production builds. Generate accessible SVGs from Mermaid sources during preparation and commit them. The production build verifies fingerprints. Only `npm run diagrams` invokes the pinned Mermaid CLI via npx. It needs Chromium and may use a Puppeteer config file via MERMAID_PUPPETEER_CONFIG.
3. Use one published registry sorted by ascending project order for previous/next links, lists, metadata and `generateStaticParams`. Await route params and call `notFound()` for absent or draft entries. Production rewrites send unknown paths to /404 before the cached shell can stream a 200. The page still calls notFound for missing entries.
4. Render pages and MDX as Server Components. Highlight code during static prerendering with server-only highlight.js. Hydrate only interactive controls such as copy buttons and fullscreen viewers. Keep the highlighter and Mermaid out of browser bundles. Use responsive Next images with intrinsic dimensions and accurate sizes. Link out to video to avoid player scripts.
5. Prerender public pages for static delivery on Vercel without a portfolio backend. Serve the approved résumé PDF from public/. Set SITE_URL to the verified absolute production origin at build time to enable canonical URLs and absolute Open Graph links. Omit it for local builds. Without an origin the sitemap has no entries and robots omits its link. The static share image at /share reads from the same profile as the main pages. Keep previews out of search results. Verify canonical links, social images and sitemap on Vercel preview before promotion.

Consult installed guides under `node_modules/next/dist/docs/app/`, especially `guides/mdx.md` and `api-reference/file-conventions/dynamic-routes.md`, before implementation.
