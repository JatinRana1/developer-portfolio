# Content schema

## Project module

Store a trusted local `index.mdx` in each project directory. Export a named `project` object and use the default MDX body for the article. Use module exports to avoid a separate YAML parser. Validate at build time against a shared TypeScript contract.

| Field | Type and validation |
| --- | --- |
| slug | Unique lowercase kebab-case string matching the folder |
| title, summary | Nonempty plain strings for H1, lists and metadata |
| stack | Nonempty array of unique verified technology names |
| status | draft or published |
| featured | Boolean. Exactly one published feature at launch |
| order | Unique positive integer among published studies. Lower numbers come first. |
| githubUrl, liveDemoUrl, demoUrl | Optional HTTPS links for source, live app and video respectively. Omit unavailable values |
| cover | Optional Figure object for previews |
| sections | Ordered array of unique section IDs and plain labels |

### StockFlow draft excerpt

```mdx
export const project = {
  slug: "stockflow",
  title: "StockFlow",
  summary: "A Laravel-based inventory management system.",
  stack: ["Laravel"],
  status: "draft",
  featured: true,
  order: 1,
  sections: [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem statement" }
  ]
}

## Overview

[TODO: Confirm scope and Jatin’s contribution.]

## Problem statement

[TODO: Confirm the inventory workflow and its constraints.]
```

## Complete study outline

Use plain H2 text matching section labels in order. Bind each H2 to its declared stable ID during MDX compilation. Validate the heading sequence against the export and fail on mismatch. Reserve H3 for subsections. The layout owns H1.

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

- ScreenWalkthrough takes a unique id, title, screenshot (Figure), purpose, functionality, backendImplementation, databaseRelationships, validations and decisions. Use nonempty text for explanations and a list of Decision records for trade-offs. Each Decision includes context, options, choice, rationale and trade-off. Explain genuinely inapplicable fields. Keep unknown details in draft.
- CodeSnippet takes a title, supported language and raw code string. Use reviewed, credential-free excerpts. Preserve whitespace when copying.
- Describe verified behavior under “Implemented” and proposals under “Planned improvements”. Keep proposals out of implemented screen records, summaries and feature claims. Never invent metrics or test results.

## Media and publication checks

Figure fields are src, width, height, alt and caption. Require positive pixel dimensions and meaningful descriptions. Diagram fields are src, title, alt and explanation. Pair each SVG with a same-stem Mermaid source named `*.mmd`. Check files exist, remove sensitive data and verify permission before placing anything in public.

Drafts may be incomplete. Block publication on missing required sections, unresolved TODOs, invalid links, broken media or unsupported claims. Review evidence manually against approved source material. Keep private notes outside public assets.

## Profile data

Require an approved email and local resumePath pointing to a downloadable PDF before launch. Use optional HTTPS linkedinUrl and githubUrl fields. Use typed records for name, role, biography, skills grouped by discipline, experience and contact. Each role needs employer, title, start, end or confirmed current status, and verified contributions. Optional evidence links point to published work. Use `[TODO: confirm with Jatin]` for missing draft details. Never substitute fictional employers or dates.
