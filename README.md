# Jatin Rana · Developer portfolio

This Next.js portfolio pairs a professional profile with engineering case studies. Visitors can scan the work history, then follow a StockFlow inventory transaction from its interface to the database, source excerpts and tests.

The design uses Geist Sans and Mono, a zinc palette and emerald focus indicators. Numbered sections, restrained motion and responsive figures keep the reading experience consistent across themes. The [design system](docs/DESIGN_SYSTEM.md) defines the visual and accessibility targets.

## Run locally

Use Node.js 24.x with npm and the committed lockfile. The clean CI rehearsal used Node 24.24.0. Next.js requires at least 20.9, but ESLint 10 has narrower engine ranges and the optional Mermaid CLI needs a recent Node release. Use the CI version for the full toolchain.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No database, Docker, credentials or environment file is required. The first build needs network access for Geist through next/font. Browsers receive the generated font files from the application.

### Environment

The only application setting is optional `SITE_URL`. Use the confirmed public HTTPS origin without a path, query, credentials or fragment. Set it before building and rebuild after changing it. For local development it can go in ignored `.env.local`. When unset, the portfolio omits canonical links and absolute sharing URLs, generates an empty sitemap and leaves its location out of robots.txt. Never put secrets in this setting.

## Architecture

- **Next.js 16 App Router, React 19 and strict TypeScript.** Pages under `src/app/` prerender known routes. Client components handle navigation, theme persistence, active contents, dialogs and clipboard actions. The static-first build uses the Next.js runtime for features such as image optimization and routing.
- **Tailwind CSS 4 and Lucide.** Global tokens and layout rules live in `src/app/globals.css`. Case-study styles live in `src/app/projects/[slug]/study.css`. Shared components live under `src/components/`.
- **Local MDX, YAML, Zod and remark-gfm.** The Next config invokes `scripts/generate.mjs` before dev and build. It validates metadata, extracts headings and writes ignored modules into `src/lib/projects/generated/`. The registry drives featured work, listings, static parameters, project navigation and sitemap discovery.
- **Technical media.** highlight.js renders code on the server. Native disclosures expose copyable excerpts. Screenshots and pre-rendered SVGs have full-size fallback links and zoom dialogs. Mermaid runs only during explicit diagram generation.

See the [architecture](docs/ARCHITECTURE.md), [component contracts](docs/COMPONENTS.md) and [content schema](docs/CONTENT_SCHEMA.md).

## Authoring

### Update the profile

Edit `src/content/profile.ts`. Keep development roles separate from earlier employment. A null end date displays Present. Leave availability and photo absent unless approved. Only configure `resumePath` after adding a reviewed public-safe PDF to `public/`. The download requires a file at that path. Everything in public is accessible even if the UI has no link to it.

### Add a case study

1. Create `src/content/projects/<slug>/index.mdx` using a unique kebab-case directory. Begin with a draft, for example

   ```mdx
   ---
   slug: inventory-notes
   status: draft
   ---

   ## Overview
   ```

2. Follow the [published example](src/content/projects/stockflow/index.mdx). Add title, summary, description, category, stack, featured and a unique positive order. Use plain H2 sections and H3 subtopics. The layout supplies H1. MDX executes code during preparation and rendering. Only accept trusted, reviewed repository content.
3. Put redacted screenshots under `public/projects/<slug>/screenshots/` and the cover under `cover/` within that project. Use web paths beginning with `/projects/<slug>/`, actual pixel dimensions, descriptive alt text and captions. Use ScreenshotViewer or ImageGallery from the [MDX mappings](src/mdx-components.tsx).
4. Put each Mermaid source beside the article as `<name>.mmd`. Run `npm run diagrams` for published entries. The pinned CLI needs Chromium and can use a Puppeteer configuration file specified by `MERMAID_PUPPETEER_CONFIG`. This command can regenerate **all** published diagrams. Review diffs, label clipping, external resources and scripts. Keep source and fingerprinted SVG together. Reference `/projects/<slug>/diagrams/<name>.svg` with DiagramViewer and provide an explanation.
5. After editorial and privacy review, set status to published locally and run the checks below before merging. Drafts have no public route. A published preview is publicly accessible, marked noindex and excluded from the sitemap. Never rely on either setting to protect sensitive files.

## Scripts and verification

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development with content regeneration |
| `npm run content` | Generate the registry and verify published content and diagram fingerprints |
| `npm run diagrams` | Render published Mermaid sources and regenerate content |
| `npm test` | Run Node tests for the registry, publication and metadata rules |
| `npm run lint` | Run ESLint |
| `npm run build` | Generate content and compile the production site |
| `npm start` | Serve an existing production build |

Run the same sequence as [GitHub Actions](.github/workflows/ci.yml) after installation. Route type generation makes Next.js layout and page types available on a fresh checkout.

```sh
npm run content
npm test
npm run lint
npx --no-install next typegen
npx --no-install tsc --noEmit
npm run build
git diff --check
npm start
```

Inspect all six pages in both themes. Try keyboard navigation, copy failure, deep links, mobile contents and media zoom. Check unknown routes, robots.txt, sitemap.xml and /share. Run `npm audit` to refresh the dependency review. The [local audit](docs/PRODUCTION_READINESS.md) records measurements and untested areas.

## Deployment and limitations

Follow the [Vercel deployment guide](docs/DEPLOYMENT.md) when release is approved. Use the Next.js preset at the repository root and `npm run build`. No static export or separate application service is needed.

The contact page uses mailto and the browser clipboard. Clipboard access can fail outside secure contexts or when permissions are denied. SVGs use foreignObject for labels. Review regeneration on target browsers. A verified deployment origin, public résumé, hosted CI run and field performance data are separate release inputs.
