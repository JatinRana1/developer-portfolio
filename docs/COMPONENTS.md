# Component contracts

Default to server rendering. Keep content in the [content model](CONTENT_SCHEMA.md) and presentation in components. Pass only serializable data to client controls.

| Component | Inputs and responsibilities |
| --- | --- |
| SiteHeader / SiteFooter | Shared route list, identity and approved links. Include skip navigation and indicate current page with aria-current. |
| MobileNav | Client disclosure with expanded state. Escape closes and returns focus to the trigger. Keep links reachable before hydration. |
| ThemeToggle | Client button with accessible name and pressed state. Apply the [theme contract](DESIGN_SYSTEM.md). |
| Container / PageHeading | Shared gutters and width. Render a single page title and optional introduction. |
| ProjectPreview | Published metadata and heading level. Use one descriptive title link, summary and stack on home and index. |
| ExperienceList / SkillGroup | Ordered role entries and skills linked to verified evidence. Omit empty optional fields. |
| ContactLinks / ProjectLinks | Order contact actions by email, LinkedIn, GitHub. Hide missing project URLs. Render available destinations with visible labels. Hide decorative Lucide icons from assistive technology. Omit an empty group. |
| ProjectPage | Metadata, sections and MDX children. Compose article header, links, contents navigation and prose in reading order. |
| TableOfContents | Section IDs and labels. Use native anchors in a labeled nav. Desktop rail and narrow disclosure share the same list data. Preserve deep links and browser history. |
| ScreenshotViewer | Local image, dimensions, alt and caption. Reserve space and use responsive sizing. |
| DiagramViewer | SVG path, title, short alt and text explanation. Include a full-size link and describe relationships in visible prose. |
| TechnicalDecision | Context, options, chosen approach, rationale and trade-off. Render semantic prose within a section. |
| ScreenWalkthrough | One typed screen record. Pair a screenshot with the user action, backend flow, relationships, validations and decision rationale. |
| CodeSnippet / CopyButton | Server-render a labeled native disclosure and highlighted code. Copy raw text on request and announce the outcome. |
| Enlarge | Enhance ScreenshotViewer and DiagramViewer with a shared accessible fullscreen dialog and original-file fallback. |
| ProjectHero | Server-render breadcrumbs, title, description, category, stack, optional dates, links and cover from the registry. |
| FeatureList / Callout | Render verified items as a list and notes as labeled asides. |
| ImageGallery | Use a responsive grid of ScreenshotViewer figures. |
| ProjectNavigation | Link adjacent published studies by title. Hide missing neighbors and omit navigation for a single study. |
| ResumeDownload | Use an approved local PDF and a descriptive download link on About and Contact. |

## Composition checks

- Map headings, links, code, tables, ScreenshotViewer, DiagramViewer, ScreenWalkthrough, CodeSnippet and TechnicalDecision centrally in MDX. Keep heading IDs identical to contents links.
- Ensure only one contents navigation is exposed at each width. Native disclosure must work without client scripting.
- Test long project names, missing URLs, many sections and narrow diagrams. No empty wrappers, nested links or clipped focus indicators.
- Keep project-specific names and copy out of reusable components. A second study should require only content and assets.
