# Portfolio requirements

Present Jatin Rana as a professional Full Stack Developer. Lead with engineering judgment, responsibilities and verified work. Avoid fresher framing and unsupported seniority claims. A hiring manager should be able to scan his experience, while an engineer can follow a decision from requirement through implementation and verification.

## Reader journeys

| Page | Required outcome |
| --- | --- |
| Home | Identify Jatin and his role, open StockFlow in one click, or continue to experience and contact. |
| Projects | Scan published work by problem, summary and verified technologies. Start with one substantive entry. |
| Project details | Read a complete [case study](CONTENT_SCHEMA.md), jump between sections and follow available source and demo links. |
| Experience | Read verified roles in reverse chronological order with dates, responsibilities and evidence of contributions. |
| About | Learn Jatin’s background and explore skills grouped by discipline with links to supporting work. |
| Contact | Offer email first, followed by LinkedIn and GitHub. Include a downloadable résumé without requiring an account. |

## Scope and quality

- Use static, repository-owned content. Exclude a CMS, database, API, authentication and message processing.
- Support keyboard, touch, screen readers, both themes and narrow screens per the [design system](DESIGN_SYSTEM.md).
- Deliver readable HTML before hydration. Give each public page a distinct title, description, canonical URL and social preview metadata.
- Treat LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 as targets at the 75th percentile when field data exists. Record lab observations separately.
- Deploy to Vercel after preview review. Follow the [release gates](TASKS.md).

## Editorial boundaries

Confirmed project facts are the name StockFlow, Laravel and inventory management. Mark missing draft details with `[TODO: evidence needed]`. Exclude drafts from public navigation, routes and metadata. Never infer professional skills from portfolio dependencies or publish sample metrics.

## Engineering case studies

Explain how requirements shape implementation, data relationships, trade-offs and testing. Give each application screen a screenshot and a technical walkthrough covering purpose, functionality, backend implementation, database relationships, validations and relevant decisions. Separate implemented behavior from planned improvements. Never invent project features, performance metrics, test results or professional achievements.

Support expandable syntax-highlighted snippets with copy controls, fullscreen screenshots and architecture diagrams, and previous/next project links. Adding a study requires only content files and associated assets.

## Approved decisions

Use server-first rendering, local MDX, pre-generated Mermaid diagrams and static deployment on Vercel. Publish verified studies even when GitHub, live demo or video links are missing. Hide unavailable links. Confirm public contact details and permission to publish project materials before launch.
