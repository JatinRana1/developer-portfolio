# Portfolio architecture

## Repository baseline

The starter uses Next.js 16.5.3 App Router, React 19.3.1, strict TypeScript, npm and Tailwind CSS 4 via Turbopack. The root layout loads Geist Sans and Mono. Global CSS currently overrides the body font with Arial. Preserve Cache Components, partial prefetching and existing CSS rules when integrating MDX. No test script, MDX, Mermaid, Lucide or motion package is present.

## Planned file ownership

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

1. Integrate `@next/mdx` in a future phase. Compile trusted local files only. Discover src/content/projects/*/index.mdx before development and production builds. Generate a server-only manifest of explicit imports, refreshing it when files are added or removed. No manual registration or page edits are required. Never construct filesystem paths from URL input.
2. Validate [metadata and headings](CONTENT_SCHEMA.md) before production builds. Generate accessible SVGs from Mermaid sources during preparation and commit them. Check freshness in CI to avoid a browser dependency on Vercel.
3. Use one published registry sorted by ascending project order for previous/next links, lists, sitemap, metadata and `generateStaticParams`. Await route params and call `notFound()` for absent or draft entries. Exercise unknown paths in production mode.
4. Render pages and MDX as Server Components. Highlight code during compilation. Hydrate only interactive controls such as copy buttons and fullscreen viewers. Keep the highlighter and Mermaid out of browser bundles. Use responsive Next images with intrinsic dimensions and accurate sizes. Link out to video to avoid player scripts.
5. Prerender public pages for static delivery on Vercel without a portfolio backend. Serve the approved résumé PDF from public/. Set metadataBase from the approved production origin. Keep previews out of search results. Verify canonical links, social images and sitemap on Vercel preview before promotion.

Consult installed guides under `node_modules/next/dist/docs/app/`, especially `guides/mdx.md` and `api-reference/file-conventions/dynamic-routes.md`, before implementation.
