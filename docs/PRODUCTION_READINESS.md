# Phase 5 · Local release audit

28 December 2026. Baseline commit `586b31d` on `chore/production-readiness` had a clean worktree. The second build included the Phase 5 changes. No deployment, hosted CI run or field telemetry was available.

## Performance

Lighthouse 13.9.1 ran against production Next.js 16.5.3 served by `npm start` on loopback under Ubuntu 24.04, Node 26.15.0, npm 11.21.3 and headless Chromium 158.0.8127.0 with GPU acceleration disabled. Both builds used the same reserved HTTPS test origin for absolute metadata. The local URL remained HTTP. Lighthouse ran its four standard categories in sequence, mobile first, using the same page order and default storage reset. Browser tooling was installed separately in a temporary directory.

- Mobile simulation used 412 × 823 CSS pixels, DPR 1.75, 150 ms RTT, 1,638.4 Kbps and 4× CPU slowdown.
- Desktop simulation used 1350 × 940, DPR 1, 40 ms RTT, 10,240 Kbps and 1× CPU.
- Each cell represents one lab run per build and profile. Local machine load, warmed server caches and simulation introduce variance. Small differences cannot establish a trend. Neither real-user INP nor production percentiles were measured.

Perf means Performance, A11y means Accessibility and BP means Best Practices. LCP is Largest Contentful Paint, CLS is Cumulative Layout Shift, TBT is Total Blocking Time, FCP is First Contentful Paint and SI is Speed Index. JS and Total count transferred bytes including response overhead, rounded to KiB.

### Mobile

| Page | Build | Perf | A11y | BP | SEO | LCP ms | CLS | TBT ms | FCP ms | SI ms | JS KiB | Total KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | before | 94 | 100 | 100 | 100 | 2846 | 0 | 149 | 766 | 766 | 156.1 | 265.7 |
| Home | after | 98 | 100 | 100 | 100 | 781 | 0 | 158 | 781 | 781 | 159.5 | 273.8 |
| Projects | before | 99 | 100 | 100 | 100 | 1795 | 0 | 77 | 758 | 758 | 156.1 | 264.1 |
| Projects | after | 98 | 100 | 100 | 100 | 1827 | 0 | 133 | 762 | 762 | 159.5 | 271.7 |
| StockFlow | before | 100 | 100 | 100 | 100 | 1359 | 0 | 86 | 1059 | 1059 | 156.1 | 310.6 |
| StockFlow | after | 99 | 100 | 100 | 100 | 1363 | 0 | 120 | 1063 | 1063 | 159.5 | 318.9 |
| Experience | before | 99 | 100 | 100 | 100 | 758 | 0 | 112 | 758 | 758 | 148.6 | 220.1 |
| Experience | after | 98 | 100 | 100 | 100 | 759 | 0 | 152 | 759 | 759 | 151.6 | 225.8 |
| About | before | 99 | 100 | 100 | 100 | 756 | 0 | 109 | 756 | 756 | 148.6 | 225.1 |
| About | after | 98 | 100 | 100 | 100 | 761 | 0 | 155 | 761 | 761 | 151.6 | 231.6 |
| Contact | before | 98 | 100 | 100 | 100 | 761 | 0 | 161 | 761 | 761 | 149.9 | 220.0 |
| Contact | after | 99 | 100 | 100 | 100 | 758 | 0 | 135 | 758 | 758 | 153.3 | 226.2 |

### Desktop

| Page | Build | Perf | A11y | BP | SEO | LCP ms | CLS | TBT ms | FCP ms | SI ms | JS KiB | Total KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Home | before | 100 | 100 | 100 | 100 | 415 | 0 | 0 | 208 | 208 | 157.4 | 280.8 |
| Home | after | 100 | 100 | 100 | 100 | 422 | 0 | 0 | 211 | 211 | 161.3 | 291.9 |
| Projects | before | 100 | 100 | 100 | 100 | 432 | 0 | 10 | 208 | 208 | 157.4 | 279.8 |
| Projects | after | 100 | 100 | 100 | 100 | 417 | 0 | 0 | 209 | 209 | 161.3 | 290.9 |
| StockFlow | before | 100 | 100 | 100 | 100 | 397 | 0 | 2 | 308 | 308 | 157.4 | 349.8 |
| StockFlow | after | 100 | 100 | 100 | 100 | 390 | 0 | 0 | 301 | 301 | 161.3 | 361.1 |
| Experience | before | 100 | 100 | 100 | 100 | 207 | 0 | 0 | 207 | 207 | 149.9 | 234.9 |
| Experience | after | 100 | 100 | 100 | 100 | 211 | 0 | 0 | 211 | 211 | 153.3 | 244.1 |
| About | before | 100 | 100 | 100 | 100 | 206 | 0 | 0 | 206 | 206 | 149.9 | 234.9 |
| About | after | 100 | 100 | 100 | 100 | 209 | 0 | 0 | 209 | 209 | 153.3 | 244.1 |
| Contact | before | 100 | 100 | 100 | 100 | 216 | 0 | 3 | 216 | 216 | 149.9 | 234.7 |
| Contact | after | 100 | 100 | 100 | 100 | 208 | 0 | 0 | 208 | 208 | 153.3 | 243.9 |

### Findings and changes

- The mobile home LCP element was the introduction. Removing the opacity entrance from the copy lets the browser display it immediately. The illustration retains its entrance with reduced-motion support. The observed LCP fell from 2,846 to 781 ms. Desktop home LCP changed from 415 to 422 ms.
- The StockFlow hero image now requests high priority. Its mobile LCP was effectively unchanged. Only the dashboard and staff screenshot transferred during the mobile study audit. All 34 figures below the cover remain lazy. Original images in dialogs mount on first open. Current WebP and SVG assets preserve the approved screenshots and vector diagrams.
- Mobile blocking time increased on five pages and decreased on Contact. All final mobile TBT results were below 160 ms. Total transferred bytes rose, including repeated HTTP header overhead. The largest JavaScript chunk kept the same filename across both builds. The final build emitted 638,038 bytes of JS across all static chunks before compression. The largest chunk was 229,413 bytes. Lighthouse flagged unused code in a shared runtime chunk. Removing framework code based on one navigation would risk interactive behavior.
- The mobile study loaded two CSS responses totaling 9,887 transferred bytes and three first-party font responses totaling 71,165 bytes. The font loader builds Geist assets locally. No third-party transfer was observed in that run. Lab CLS rounded to zero across the matrix.
- The MDX compiler runs at preparation time. The server registry imports generated modules, syntax highlighting stays on the server, and Mermaid renders separately. A browser chunk scan found no highlight.js, MDX compiler or Mermaid markers. Client boundaries remain confined to navigation, theme controls, clipboard, media dialogs and contents tracking. No site dependency was added.

## Accessibility and compatibility

| Engine on Linux | CSS viewport widths | Themes |
| --- | --- | --- |
| Chromium 158.0.8127.0 | 320, 375, 768, 1024, 1440 | Dark and light |
| Firefox 162.0.1 | 375, 1440 | Dark and light |
| Playwright WebKit 27.2 | 375, 1440 | Dark and light |

Playwright 1.66.1 exercised the six public pages at each combination. WebKit used temporary Ubuntu shared libraries. Tests checked reflow, loaded Geist faces, theme change and reload, reduced motion, mobile menu Escape, project navigation, sticky desktop contents and mobile disclosure, anchor navigation, image decoding, screenshot and diagram zoom, focus return, disclosure expansion and copy feedback. Firefox logged a font request cancellation during rapid navigation. Loaded font checks and visual inspection passed. Clipboard success messages appeared in all three engines. Chromium additionally verified copied text and simulated denied clipboard access.

**Automated checks.** axe-core 4.14.1 reported no violations across 24 Chromium page scans covering six pages at 375 and 1440 in both themes, plus a modal and expanded snippet scan. Tags included WCAG 2 A/AA, 2.1 A/AA, 2.2 AA and best practices. A baseline Lighthouse diagnostic still found a visible-label mismatch on the project link despite a score of 100. The link now uses its visible action with the project title for assistive technology. A stretched target preserves the clickable project area. Project titles are real headings. The theme control uses the stronger boundary color. Checked accessibility-tree landmarks, named buttons and links, heading structure, contact status and copy live regions.

**Interactive review.** A keyboard walkthrough in headless Chromium followed the skip link, breadcrumb, original image link, enlargement, zoom, Close, scrollable region, Escape and mobile contents links. Focus rings were visible and Escape returned to the trigger. Native modal behavior prevented tabbing into background controls. Chromium can move focus to browser chrome between the last and first dialog controls. Reviewed responsive captures, target sizing and selected screenshots. Checked 2× visual viewport scaling, 200% CSS zoom and narrow reflow separately.

**Remaining checks.** No screen reader was available for spoken announcements. Browser toolbar zoom, physical touch devices, Safari and real user sessions remain unverified. Automated results and accessibility-tree inspection do not establish full WCAG 2.2 AA conformance.

## Security and privacy

- Full npm audit returned zero reported vulnerabilities. The clean Node 24 install also returned zero. No advisory required a dependency change. npm reported peer ranges ending at ESLint 9 for eslint-plugin-import 2.32.0, eslint-plugin-jsx-a11y 6.10.2 and eslint-plugin-react 7.37.5 under eslint-config-next. The locked ESLint 10 installation, lint and build passed. Monitor plugin support before the next dependency update. No forced fixes or major upgrades were applied.
- Checked the public tree, MDX, rendered HTML, RSC payloads and client bundles for credential patterns, private contact fields, local paths and raw configuration. Reviewed a contact sheet of all 29 approved screenshots. The public project directory contains only those WebPs and six SVGs. SVG XML and script, handler and external reference checks passed. A phone-related match in a framework chunk was a form input type. No private résumé, private phone link or unexpected disclosure was identified. These checks cannot identify every possible secret.
- Profile links matched the approved mailto and HTTPS destinations. Clipboard handlers write only on explicit interaction. The portfolio has no submission backend. Current employment, optional photo and availability remain unchanged. Public files and repository history must be reviewed independently of route visibility.
- Local MDX can execute JavaScript. Review source, imported assets, SVG contents and links before merging. Fingerprints check freshness only. Do not accept arbitrary remote MDX or grant secrets to untrusted pull requests.

### HTTP policy

The local server returned the configured headers on pages, crawler routes, share image, public media and custom 404 responses. X-Powered-By was absent. MIME sniffing is disabled, frame embedding is denied, cross-origin referrers use strict-origin-when-cross-origin and camera, microphone, geolocation and payment are disabled.

The page CSP defaults to the same origin and blocks objects, base URLs, form submissions, inline event attributes and framing. Standalone project SVGs receive a stricter default-deny policy with embedded styling permitted. Pages allow inline scripts for static App Router bootstrap data and pre-paint theme selection. Inline styling supports framework and media layout. Development also permits eval. Inline scripts leave residual injection risk. A request nonce would require changes to static rendering. See [Next.js CSP guidance](https://nextjs.org/docs/app/guides/content-security-policy) and [MDN script policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src). Check platform-level HTTPS, HSTS, preview tooling and actual response headers after deployment. No blanket security guarantee is implied.

## Discovery and release gates

Local HTTP checks covered the six routes, all 35 public assets, /share, /robots.txt, /sitemap.xml and two missing paths. Both missing paths returned 404 and the custom page. Reviewed distinct titles and descriptions, canonical paths, Open Graph and Twitter fields, Person JSON-LD, internal links, social PNG and crawler output. The configured build listed six entries. Registry tests exclude drafts and previews from the sitemap. SITE_URL is optional and validated as an HTTPS origin. Without it the build has no sitemap entries or absolute canonical links.

The GitHub Actions workflow parsed locally. An isolated source copy without generated modules, dependencies or a Next.js cache passed npm ci, content generation, 14 tests, lint, route type generation, TypeScript and build using Node 24.24.0. GitHub-hosted execution, Vercel preview and rollback verification, production origin, external crawler cards, field performance and release approval remain open. Follow the [deployment guide](DEPLOYMENT.md) after authorization.
