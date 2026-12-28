# Project content

## Add a project

Create `src/content/projects/<slug>/index.mdx`. Copy the [StockFlow study](../src/content/projects/stockflow/index.mdx) and change the slug and order. A draft needs only a matching slug and `status: draft` in YAML frontmatter. Never place private files under `public/`, even for drafts.

Use trusted repository content only. MDX executes JSX on the server. Frontmatter replaces the planned JavaScript metadata export so discovery, validation and draft filtering happen before compilation.

1. Fill in the verified fields below. Add plain Markdown H2 headings and content. Use H3 for subtopics.
2. Put approved assets in `public/projects/<slug>/`. Run `npm run diagrams` when changing a Mermaid source.
3. Set `status: published` to include the project. Use `preview: true` only for an intentionally public placeholder. Previews are labeled and set to noindex. Drafts have no public route or metadata.
4. Run `npm run content`, `npm test` and `npm run build`. Check the listing, links, keyboard controls, headings and both themes. No React edits or manual registry changes are needed.

## Frontmatter contract

| Field | Validation for published entries |
| --- | --- |
| title, summary, description, category | Required nonempty strings. Summary appears in previews. Description supplies hero copy and SEO. |
| slug | Unique lowercase kebab-case folder name |
| stack | Nonempty array of unique technology names |
| status | Publication state, either draft or published |
| projectStatus | Optional verified software lifecycle description. Omit when unknown. |
| featured | Required boolean. The homepage displays every featured published entry in order. |
| order | Unique positive integer among published entries. Lower numbers come first. |
| preview | Optional boolean, default false |
| cover | Optional Figure object. Its src must belong to this project. |
| githubUrl, liveDemoUrl, demoUrl | Optional public HTTPS links for source, live app and video. Omit unknown values. |
| startDate, endDate | Optional verified ISO dates (YYYY-MM-DD). End cannot precede start. |
| sections | Optional ordered list of objects with id and label to preserve existing links across title edits |

Unknown fields fail validation. The layout owns the H1, project hero and neighbor links. Every published article needs at least one H2. The compiler assigns lowercase, hyphenated IDs and extracts the H2 contents list. If sections are supplied, each label must match the corresponding H2. Duplicate or reserved IDs fail validation. Use simple unique headings without inline formatting.

## Complete study editorial checklist

Use this outline for full studies. Review completeness and evidence manually. A preview may omit unavailable sections.

| ID | Evidence or explanation to supply |
| --- | --- |
| overview | Scope, users and personal contribution |
| problem | Original workflow and pain points |
| requirements | Functional needs and constraints |
| architecture | Mermaid component or flow diagram and request path |
| database | Mermaid ER diagram with verified keys and cardinality |
| screenshots | Screen walkthroughs connecting interface actions to implementation |
| business-logic | One verified rule, its edge cases and observable behavior |
| security | Verified controls, boundaries and limitations |
| testing | Actual test commands, covered behavior and remaining gaps |
| challenges | Symptom, investigation, resolution and verification |
| decisions | Alternatives, rationale and consequences |
| improvements | Clearly labeled proposals separate from shipped work |

## Repeatable MDX blocks

- ProjectMetrics takes an items array of value and label pairs. Use short labels and explain the measurement context in prose.
- ScreenWalkthrough takes a unique id, title, screenshot (Figure), purpose, functionality, backendImplementation, databaseRelationships, validations and decisions. Use nonempty text for explanations and a list of Decision records for trade-offs. Each TechnicalDecision takes context, options (string array), choice, rationale and tradeOff. Explain genuinely inapplicable fields. Keep unknown details in draft.
- CodeSnippet takes a title, supported highlight.js language and raw code string. Fenced code uses the same component and defaults to plaintext. Use reviewed, credential-free excerpts. Preserve whitespace when copying.
- Describe verified behavior under “Implemented” and proposals under “Planned improvements”. Keep proposals out of implemented screen records, summaries and feature claims. Never invent metrics or test results.

## MDX examples

Use GFM for tables, task lists and strikethrough. Use the registered JSX components without imports. This illustrates authoring syntax only.

```mdx
## Explanation

<Callout title="Context">Explain the constraint here.</Callout>

<FeatureList items={["Verified behavior"]} />

<CodeSnippet title="Example" language="ts" code={"const value = 1;"} />

<ScreenshotViewer src="/projects/example/screen.png" width={1280} height={720}
  alt="Describe the visible workflow" caption="Screen title" />

<DiagramViewer src="/projects/example/flow.svg" width={800} height={400}
  alt="Describe the diagram" title="Flow" explanation="Explain the relationships." />
```

## Media and publication checks

Figure fields are src, width, height, alt and optional caption. ImageGallery accepts an images array of Figures. Markdown images use a reserved 16:9 frame. Require positive pixel dimensions and meaningful descriptions. DiagramViewer requires src, width, height, title, alt and explanation. Store each Mermaid source beside index.mdx as `<name>.mmd`. The pinned CLI renders published sources to `public/projects/<slug>/diagrams/<name>.svg`. Include both files in review. The build checks source and SVG freshness without loading Mermaid in the browser. Check files exist, remove sensitive data and verify permission before placing anything in public.

Drafts may be incomplete. Check required sections, working links and factual claims before publication. Published TODOs fail validation. Review evidence manually against approved source material. Keep private notes outside public assets.

## Profile data

Edit `src/content/profile.ts` for identity, public contact links, experience, education and technical interests. Use `end: null` for a confirmed ongoing role and replace it with the end month and year when confirmed. The development and earlier work lists are separate. Recognition belongs to its role.

Omit optional availability, photo and résumé fields until approved. Set `resumePath` to a root-relative path only after placing a reviewed public-safe PDF in `public/`. The download requires both the path and a file. A photo needs a local source, width and height. Never put private records in public assets or profile data.
