<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Repository Guidelines

## Scope and workflow

Follow the approved [requirements](docs/REQUIREMENTS.md), [architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), [components](docs/COMPONENTS.md), [content schema](docs/CONTENT_SCHEMA.md) and [phase checklist](docs/TASKS.md).

Implement one phase at a time. Stop after verification and wait for Jatin’s explicit approval before starting the next phase. Planning approval alone does not authorize implementation. Never commit or push without Jatin’s approval, including changes to this file.

## Structure and conventions

Keep routes in `src/app/`, reusable UI in `src/components/`, trusted content in `src/content/` and public assets in `public/`. Use strict TypeScript, two-space indentation, PascalCase component names and kebab-case project slugs. Prefer reusable, typed, accessible components. Default to Server Components and isolate client-side interaction. Avoid unnecessary dependencies and overengineering.

Never expose secrets or credentials in code, snippets, screenshots, logs or documentation. Never invent project features, performance metrics, test results or professional achievements. Label planned improvements separately.

## Development and verification

Run `npm run dev` locally. After every implementation phase run `npm run lint`, `npx --no-install tsc --noEmit` and `npm run build`. Use `npm start` to inspect a production build. Run relevant tests and phase acceptance checks. No test script is configured yet.

Update `docs/TASKS.md` after completing verified tasks. Record checks, outcomes and blockers. Leave unverified tasks open. Include the phase, scope, verification results and relevant UI screenshots in review requests.
