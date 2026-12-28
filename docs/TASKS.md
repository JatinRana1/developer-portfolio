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

- [x] Identify which StockFlow materials may be shared (deferred from Phase 0).
- [x] Obtain approved StockFlow evidence, screen captures, diagrams and any available source, live demo or video URLs.
- [x] Author all [study sections](CONTENT_SCHEMA.md) from verified material. Build the contents rail, mobile disclosure, figures and optional links.
- [x] Verify screen walkthroughs against the schema and separate implemented features from planned improvements.
- [x] Test expandable highlighted snippets, exact copying and clipboard failure. Test fullscreen screenshots and diagrams with keyboard, touch, Escape and focus restoration.
- [ ] Verify previous/next links for single, first, middle and last studies. Skip drafts and hide unavailable external links.

**Accept when** deep links work on reload, every contents link reaches its heading, diagrams remain understandable without JavaScript and Jatin approves the technical claims and redactions.

**Verified for Phases 3.4 and 3.5** — The published registry entry uses the Admin dashboard on Home, Projects and the study. The 17 sections include 16 primary and 13 supporting captures from the approved StockFlow evidence at revision `5f34473`. Compared decoded RGB pixels and dimensions for all 29 lossless WebPs. Five PHP excerpts match their source ranges. The 74 passing PHPUnit tests and 815 assertions come from the recorded isolated StockFlow run. StockFlow was read-only during integration.

Preserved six Mermaid sources and checked six rendered SVGs for scripts, event handlers and external references. Adjusted embedded label typography for browser font substitution and verified label bounds. Recheck label clipping after regenerating diagrams.

Content generation, 12 portfolio tests, lint, TypeScript, production build and whitespace checks passed. Local production Chromium checks covered Home, Projects and StockFlow at 320, 375, 768 and 1440 px in both themes under reduced motion with no page overflow. Verified contents targets, sticky navigation, mobile disclosure, deep-link reload, lazy media, keyboard zoom, touch controls, Escape, focus restoration, highlighted disclosures, exact clipboard text and failure feedback. Diagram images and prose remained present with JavaScript blocked. Full-page review captures are in `/tmp/p34/review/{home,projects,stockflow}-{375,768,1440}-{dark,light}.jpg`.

Only one study is published. No adjacent study links or unverified external destinations are shown. Multi-study navigation remains a separate check. Jatin approved Phase 3, including the StockFlow case study and visual review. Production origin, public repository access and deployment remain unconfirmed.

## 4. Personal branding and portfolio content

- [x] Centralize verified profile, roles, recognition, education, expertise, learning and public contact links.
- [x] Complete Home, Projects, Experience, About and Contact. Preserve the approved StockFlow content and project discovery.
- [x] Add conditional résumé download, email copying, metadata, Person JSON-LD, social preview, sitemap, robots and missing-page view.
- [x] Verify local production behavior and capture both themes.
- [x] Obtain visual and editorial approval for Phase 4.
- [ ] Confirm production origin before release.
- [x] Enable the supplied public-safe résumé through `profile.resumePath`. The production build, tests, lint and TypeScript passed. Chromium downloaded `resume.pdf` from Home, About and Contact at 375 and 1440 px. All six files matched the supplied PDF byte for byte.

**Verification** — Development homepage returned 200. Content generation, all 12 registry tests, ESLint, TypeScript, production build and whitespace checks passed. Chromium exercised six routes at 320, 375, 768, 1024 and 1440 px in dark and light themes with reduced motion. No page overflow. Checked theme persistence, keyboard focus, skip link, mobile Escape, email copy and failure feedback, contact destinations, absent résumé links and page metadata. Confirmed StockFlow’s 17 sections, 35 figures, lazy media, enlargement and code copying. Unknown pages and project slugs returned 404.

A temporary test origin produced canonical links, social image URLs and six sitemap entries. The final build omits the origin, canonical links and sitemap entries. No PDF, phone, private résumé fields or unaudited academic project were added. External profile destinations were checked against the supplied URLs. Review captures are in `/tmp/phase4/review/{home,experience,about,contact}-{375,768,1440}-{dark,light}.png` with `share.png` for the social image.

## 5. Production readiness

Phases 0–4 were approved and merged. Phase 5 began on a clean `chore/production-readiness` at `586b31d`.

- [x] Verify the baseline and compare production Lighthouse results for six pages, mobile and desktop.
- [x] Improve home rendering, project link accessibility and heading structure. Check server boundaries, scripts, styles, fonts, media, copy actions and navigation.
- [x] Check Chromium, Firefox and Linux WebKit in both themes, keyboard focus, reduced motion, responsive reflow, accessibility trees, axe scans and simulated magnification.
- [x] Audit dependencies, public content and configuration. Verify production response headers, SEO, 404s, social preview and sitemap with and without SITE_URL.
- [x] Write the README, [deployment guide](DEPLOYMENT.md) and [audit report](PRODUCTION_READINESS.md). Rehearse the CI commands locally with Node 24 in a clean copy.
- [ ] Confirm an actual hosted GitHub Actions run.
- [ ] Check screen reader announcements, physical devices, Safari and browser toolbar zoom.
- [ ] Confirm production origin, authorized Vercel preview and platform behavior. Obtain release approval before deployment. Perform post-deployment smoke tests and gather field data when available.

**Local verification** — npm ci in isolation, npm run content, npm test (14 passed), npm run lint, npx --no-install next typegen, npx --no-install tsc --noEmit, npm run build, git diff --check and npm start passed. The development homepage returned 200. npm audit reported zero advisories. ESLint peer warnings are recorded in the audit. Production checks included 24 paired Lighthouse reports, 26 axe scans, successful public assets and two custom 404s. Local captures are in `/tmp/p5/` for review. No hosted run or deployment was initiated.
