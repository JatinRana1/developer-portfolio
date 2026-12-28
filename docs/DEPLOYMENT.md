# Vercel deployment guide

This is a release procedure. No deployment is required to develop or test locally.

## Before importing

1. Confirm the release commit, owner approval, reviewed assets and public contact details. Run the [local checks](../README.md#scripts-and-verification) and inspect the hosted CI result for the intended revision.
2. Decide which hostname will be canonical. If Vercel assigns the hostname on first import, leave SITE_URL unset until the actual hostname is known. Confirm project visibility and preview protection before importing. Importing can start a deployment immediately.
3. Check the [Next.js integration](https://vercel.com/docs/frameworks/full-stack/nextjs) and [Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) for the target account. The local CI rehearsal used Node 24.

## Project settings

Once authorized, create a new project in the intended Vercel team, connect GitHub and import this repository. Review GitHub permissions and select only the intended repository.

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Framework | Next.js |
| Node.js | 24.x |
| Install | npm ci |
| Build | npm run build |
| Output | Framework default |
| Production branch | Confirm main in Git settings |
| Production environment | SITE_URL set to the verified HTTPS origin |

Use the full Next.js build. Do not set an export directory, add a standalone server or require Docker. The config generates ignored MDX modules before compilation. Check that committed Mermaid sources, matching SVGs and public media are present. No existing local build cache is needed.

Set SITE_URL in the production scope and redeploy after changing it. Keep the value free of credentials, subpaths, query strings and fragments. Preview builds can omit it. To test absolute metadata on a protected preview, use a confirmed preview origin in that scope and rebuild. Avoid advertising preview URLs as canonical production URLs. Use platform access controls for private previews. Robots rules are public crawl guidance.

## Preview and release checks

Check the intended commit on a preview before authorizing production promotion. A successful local build does not exercise Vercel routing, platform headers, access policies or image optimization. Review build logs and confirm the generated StockFlow route. After promotion repeat the checks against the public hostname.

Set ORIGIN in your shell to the confirmed origin, without a trailing slash. These commands are for a publicly accessible deployment.

```sh
for path in / /projects /projects/stockflow /experience /about /contact /share /robots.txt /sitemap.xml /missing /projects/missing; do
  curl -sS -o /dev/null -w "%{http_code} %{content_type} %{url_effective}\\n" "${ORIGIN}${path}"
done
curl -sSI "$ORIGIN/projects/stockflow"
curl -fsS "$ORIGIN/robots.txt"
curl -fsS "$ORIGIN/sitemap.xml"
```

- Expect 200 on public pages, a PNG at /share, text robots and an XML sitemap. Both missing routes should return 404 with the custom page. Check direct deep links and refresh on the case study.
- Confirm each canonical and Open Graph URL uses the intended host. Inspect Twitter cards, the profile share image and project cover, Person JSON-LD, and the absence of private information. The sitemap should include the five main routes and each published non-preview study. Check the robots sitemap link.
- Check theme initialization before paint, responsive navigation, skip link, keyboard focus, fonts, optimized images, code copying and modal zoom. Check the browser console for policy violations. Verify the page response headers and the stricter standalone SVG policy described in the [audit](PRODUCTION_READINESS.md).
- Verify contact destinations without sending a message. Verify the résumé links on Home, About and Contact download the approved PDF. Test with assistive technology, Safari and physical devices before making compatibility claims.

## Domain changes and redeployment

Add a custom hostname in the project's Domains settings. Apply only the DNS records Vercel gives for that hostname. Verify ownership and certificate issuance. Choose one primary hostname and configure the other aliases to redirect. Update production SITE_URL and create a fresh production build. Confirm redirects preserve paths and check that no old hostname remains in sharing metadata or sitemap entries.

For a code change, use the reviewed Git integration workflow and verify the resulting deployment revision. For a settings-only change, redeploy the selected revision from Deployments with the new settings. Use a clean build if a cache problem is suspected. Keep the previous working deployment available.

## Rollback

Record the failing revision, symptom and last known good deployment. If a release breaks navigation, exposes unexpected content or fails critical checks, stop promotion. For an active production incident, use the authorized [Instant Rollback](https://vercel.com/docs/instant-rollback) action on an eligible known-good deployment. Check the target domain and configuration before confirming. Verify the active deployment, assets, metadata, headers and critical pages again. A rollback restores a previous build and may restore earlier configuration. Reconcile changes in Git before the next promotion. If no eligible target exists, rebuild a reviewed known-good revision with confirmed settings. If sensitive material was exposed, restrict access, remove public copies and rotate affected credentials separately.

## Troubleshooting

| Symptom | First checks |
| --- | --- |
| Install or lint failure | Match Node 24 and the committed npm lockfile. Inspect peer warnings separately from fatal errors. Avoid forced upgrades. |
| Missing generated registry | Verify root directory and scripts. Run npm run content locally. Resolve reported YAML, heading, duplicate order or media failures. |
| Missing route types | Run npx --no-install next typegen before standalone TypeScript checks. |
| Stale diagram | Regenerate locally with Chromium, review the diagram and include both source and stamped SVG. |
| Font download error | Verify build-time network access to the Geist font provider. Browser font requests should remain first-party. |
| Unexpected 404 | Check published status, slug, case-sensitive asset paths and the production rewrite manifest. Rebuild after adding content. |
| Missing social URL | Verify SITE_URL scope and rebuild. Check preview access controls and social crawler caches. |
| Broken UI after adding headers | Inspect browser violations, response headers and platform overrides. Test theme initialization and hydration before rollout. |
