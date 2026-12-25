# Implementation phases

After each implementation phase run `npm run lint`, `npx --no-install tsc --noEmit`, `npm run build` and the relevant acceptance checks. Record verified outcomes here and leave failures open. Stop for Jatin’s explicit approval before starting the next phase.

## 0. Confirm content and release decisions

- [x] Record [approved decisions](REQUIREMENTS.md) for server-first static delivery, local MDX, pre-generated diagrams, email-first contact and publication without external links.
- [x] Append project rules while preserving the Next.js instructions.

StockFlow material approval moved to Phase 3 at Jatin’s request.

## 1. Foundation and navigation

- [x] Apply [tokens](DESIGN_SYSTEM.md), Geist typography, theme persistence, shared layout and navigation. Add Lucide for functional icons.
- [x] Establish route shells and replace starter branding.

**Accept when** navigation works with keyboard and touch, refresh preserves the theme without a flash, and 320, 768, 1024 and 1440 px layouts have no page overflow.

**Verified for Phase 1** — Lint, TypeScript and production build passed. A fresh build cache resolved a repeated Turbopack worker port error. Headless Chromium passed at 320, 375, 768, 1024 and 1440 px on all six route shells. Checks covered horizontal overflow, accessible H1 count, skip link, touch navigation, desktop active underline, mobile Escape and focus return, dark default, keyboard theme switching and saved light mode on the first animation frame after reload. StockFlow is a preview only.

## 1.1. Premium UI/UX refinement

- [x] Refine identity, editorial type, navigation, theme surfaces and footer.
- [x] Build the responsive hero, résumé fallback, reusable numbered sections and StockFlow browser frame.
- [x] Review both themes at 375, 768 and 1440 px. Verify navigation, contrast, persistence, reduced motion and horizontal reflow.

**Accept when** lint, types and build pass, visual checks are recorded and missing materials remain clearly identified. Wait for Jatin’s visual approval before Phase 2.

**Verified for Phase 1.1** — Lint, TypeScript and production build passed. Chromium checks passed at 320, 375, 768, 1024 and 1440 px for navigation, theme persistence, reduced motion and reflow. Reviewed light and dark captures, corrected the drawing alignment and tightened hero spacing. Checked text token contrast (minimum 5.25:1 on canvas). The résumé PDF and StockFlow screenshot remain pending. Visual approval received.

## 2. Content pipeline

- [x] Configure MDX and the [registry](ARCHITECTURE.md). Add schema checks, heading IDs, Mermaid generation and validation tests.
- [x] Exercise published, draft, duplicate slug, missing asset and mismatched heading fixtures.
- [x] Test automatic discovery, project ordering and build-time syntax highlighting.

**Accept when** invalid published fixtures fail validation, draft and unknown URLs return 404, and a second local fixture renders through the same layout with only content and assets added. Keep fixtures out of production.

**Verified for Phase 2** — ESLint, TypeScript, production build, whitespace checks and 12 registry tests passed. Only the StockFlow preview appears in the repository content. Its public route was prerendered with noindex and without unverified links. The production routing check returned HTTP 404 for unknown and draft slugs.

An isolated copy added a second published MDX file, its assets and a draft without editing any page. Both published routes prerendered. Verified discovery and removal during development, canonical configuration, Mermaid CLI rendering, GFM, highlighting, exact code copying, section anchors, previous/next links, media zoom, Escape and focus restoration. Chromium checks passed at 375, 768 and 1440 px in both themes without horizontal page overflow. Temporary captures are under `/tmp/phase-2/`. Awaiting review before Phase 3.

## 3. StockFlow reading experience

- [ ] Identify which StockFlow materials may be shared (deferred from Phase 0).
- [ ] Obtain approved StockFlow evidence, screen captures, diagrams and any available source, live demo or video URLs.
- [ ] Author all [study sections](CONTENT_SCHEMA.md) from verified material. Build the contents rail, mobile disclosure, figures and optional links.
- [ ] Verify screen walkthroughs against the schema and separate implemented features from planned improvements.
- [ ] Test expandable highlighted snippets, exact copying and clipboard failure. Test fullscreen screenshots and diagrams with keyboard, touch, Escape and focus restoration.
- [ ] Verify previous/next links for single, first, middle and last studies. Skip drafts and hide unavailable external links.

**Accept when** deep links work on reload, every contents link reaches its heading, diagrams remain understandable without JavaScript and Jatin approves the technical claims and redactions.

## 4. Complete the portfolio

- [ ] Collect approved biography, skills, employment history, contact details, résumé PDF and production origin.
- [ ] Populate Home, Projects, Experience, About and Contact. Add metadata, sitemap, robots rules, social previews and a useful missing-page view.

**Accept when** StockFlow is reachable directly from Home, every route has approved copy, the résumé downloads from About and Contact, email precedes LinkedIn and GitHub, all contact actions work and no draft appears in public output.

## 5. Verify and release

- [ ] Run `npm run lint`, the future validation suite and `npm run build`. Smoke-test production with `npm start`. Record test commands once tooling is selected.
- [ ] Review both themes in Chromium, Firefox and Safari. Check keyboard order, screen reader landmarks, zoom, contrast and reduced motion. Inspect mobile performance and client bundles.
- [ ] Review Vercel preview, canonical origin and crawler settings. Obtain launch approval before promoting.

**Accept when** checks pass, no public TODOs or broken links remain, client bundles exclude Mermaid and the production routes pass a post-deploy smoke test.
