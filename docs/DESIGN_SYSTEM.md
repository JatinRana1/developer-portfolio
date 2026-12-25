# Design system

Use typography, alignment and thin rules to separate sections. Lead with the project problem and a clear reading path. Avoid oversized hero panels, decorative gradients, animated backgrounds and skill meters.

## Semantic tokens

Expose CSS variables through Tailwind’s inline theme. Components consume roles so theme changes stay centralized.

| Role | Dark default | Light |
| --- | --- | --- |
| Canvas | #09090b | #fafafa |
| Surface | #18181b | #ffffff |
| Text | #fafafa | #18181b |
| Secondary text | #a1a1aa | #52525b |
| Decorative divider | #3f3f46 | #e4e4e7 |
| Control boundary | #71717a | #71717a |
| Link and focus | #34d399 | #047857 |

Use emerald for links, focus and active markers. Underline inline links. Start dark on first visit, persist explicit theme locally and apply it before paint. Handle blocked storage gracefully. Set native color scheme to match.

- Geist Sans body 16/26 px, article 18/30 on wider screens. H1 36–56 px, H2 26–32 px, H3 20–24 px with 1.2 line height. Use rem units.
- Geist Mono 14/22 px for code and technical labels. Preserve zoom and wrapping.
- Spacing scale 4, 8, 12, 16, 24, 32, 48, 64 and 96 px. Controls and figures use 8 px radii. Use a 2 px focus outline with 3 px offset.

## Layout

| Width | Behavior |
| --- | --- |
| Below 768 px | 16 px gutters, menu disclosure, stacked summaries, inline contents disclosure before article |
| 768–1023 px | 24 px gutters, horizontal navigation if it fits, stacked article and contents |
| 1024 px and up | 32 px gutters, centered 1200 px shell, 68ch reading column and 224 px sticky contents rail with 48 px gap |

Keep the rail 24 px from the viewport top with independent overflow for long lists. Let wide figures span the article column. Confine horizontal scrolling to labeled, keyboard-accessible code, diagram and table regions. Provide full-size diagram links.

## Accessibility and motion

Target WCAG 2.2 AA. Provide a skip link, landmarks, one H1, ordered headings, visible keyboard focus and unobscured anchor targets. Aim for 44 px touch targets. Check normal text at 4.5:1 and large text, controls and meaningful graphics at 3:1 in both themes. Pair color with text or shape. Test 320 CSS px reflow and 200% zoom.

Use CSS for brief color transitions up to 150 ms. Respect reduced motion. Require a documented interaction need before adding Framer Motion.

## Reading controls

- Pair each screen with its technical explanation in document order. Stack image and text on narrow screens. Distinguish “Implemented” and “Planned improvements” with explicit headings.
- Start snippets collapsed. Show title, language and disclosure state. Ensure highlighted text meets contrast targets. Announce copy success or failure in a live region and allow manual selection.
- Open screenshots and diagrams in a labeled fullscreen dialog. Move focus inside, contain Tab navigation, support zoom and pan, and restore trigger focus on Escape or visible Close. Keep captions and explanations available.
- Place previous and next links after the article. Stack them on mobile. Label résumé downloads with the PDF format.
