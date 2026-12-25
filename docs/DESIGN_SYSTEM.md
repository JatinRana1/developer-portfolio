# Design system

Use typography, alignment and thin rules to separate sections. Lead with the project problem and a clear reading path. Pair a personal wordmark and editorial hero with an original, static exploded-layer drawing. Reserve ambient light and grid lines for artwork and media. Keep prose on a quiet background.

## Semantic tokens

Expose CSS variables through Tailwind’s inline theme. Components consume roles so theme changes stay centralized.

| Role | Dark default | Light |
| --- | --- | --- |
| Canvas | #09090b | #fafafa |
| Surface | #18181b | #ffffff |
| Text | #fafafa | #18181b |
| Secondary text | #a1a1aa | #52525b |
| Decorative divider | #2c2c31 | #dcdfe0 |
| Control boundary | #71717a | #71717a |
| Link and focus | #34d399 | #047857 |

Use emerald for links, focus and active markers. Underline inline links. Start dark on first visit, persist explicit theme locally and apply it before paint. Handle blocked storage gracefully. Set native color scheme to match.

## Typography and rhythm

- Use Geist Sans at 16–18 px with 1.6 line height for prose. Limit introductions to 48ch and articles to 68ch.
- Set display names in 600 weight at clamp(3.25rem, 7vw, 5.5rem), 1.04 line height and −0.065em tracking. Use 28–48 px for the role, 36–56 px for project headings and 20–26 px for subheadings. Keep fluid sizes in rem and viewport units.
- Use Geist Mono at 12–14 px for numbered labels, captions and code. Reserve uppercase and wider tracking for short labels.
- Use a 4 px base, 8–16 px within groups, 24–32 px between related elements and 48–96 px between sections. Controls use 8 px radii and 44 px minimum targets. Outlines use 2 px strokes and 3 px offsets.
- Use a near-black zinc canvas with graphite layers in dark mode. Pair paper white with cool gray lines and deeper emerald in light mode. Keep control contrast independent of ambient effects.

## Layout

| Width | Behavior |
| --- | --- |
| Below 768 px | 16 px gutters, menu disclosure, stacked summaries, inline contents disclosure before article |
| 768–1023 px | 24 px gutters, horizontal navigation if it fits, stacked article and contents |
| 1024 px and up | 32 px gutters, centered 1200 px shell, 68ch reading column and 224 px sticky contents rail with 48 px gap |

Use a roughly 55/45 hero split and reverse the emphasis in project spreads with a larger media column. Stack content first on phones. Introduce sections with a two-digit index, title and rule. Reuse this rhythm for experience and skills. Show missing media as a labeled placeholder in a browser frame. Never simulate product data.

Keep the rail 24 px from the viewport top with independent overflow for long lists. Let wide figures span the article column. Confine horizontal scrolling to labeled, keyboard-accessible code, diagram and table regions. Provide full-size diagram links.

## Accessibility and motion

Target WCAG 2.2 AA. Provide a skip link, landmarks, one H1, ordered headings, visible keyboard focus and unobscured anchor targets. Aim for 44 px touch targets. Check normal text at 4.5:1 and large text, controls and meaningful graphics at 3:1 in both themes. Pair color with text or shape. Test 320 CSS px reflow and 200% zoom.

Use CSS only. Allow a single 420 ms entrance with a small stagger, 150–200 ms control transitions and a 240 ms media lift up to 4 px. Limit hover movement to fine pointers. Disable all animation and transitions under reduced motion. Preserve normal scrolling and immediate focus indication.

## Reading controls

- Pair each screen with its technical explanation in document order. Stack image and text on narrow screens. Distinguish “Implemented” and “Planned improvements” with explicit headings.
- Start snippets collapsed. Show title, language and disclosure state. Ensure highlighted text meets contrast targets. Announce copy success or failure in a live region and allow manual selection.
- Open screenshots and diagrams in a labeled fullscreen dialog. Move focus inside, contain Tab navigation, support zoom and pan, and restore trigger focus on Escape or visible Close. Keep captions and explanations available.
- Place previous and next links after the article. Stack them on mobile. Label résumé downloads with the PDF format.
