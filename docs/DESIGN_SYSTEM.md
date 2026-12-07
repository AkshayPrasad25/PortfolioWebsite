# Design system

Owner: design lead (Opus). Developers build to this; changes to tokens or shared
components go through the design lead.

## Idea

Akshay's pitch is that he takes an idea all the way to a deployed product. The
site draws that literally, once: a circuit trace on an engineering grid that
runs **Idea → Architecture → Code → Deploy** in the hero. That trace is the one
memorable thing. A single hairline continues down the left gutter of the page,
and every section header sits on it as a small square node, so the whole page
reads as one path. Everything else is quiet, precise and dark.

## Tokens (`src/app/globals.css`)

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | #080B0D | page background |
| `surface` | #101719 | panels |
| `raised` | #172321 | raised panels, hover fills |
| `line` | #23332F | borders, hairlines, grid |
| `signal` | #36E6A0 | the trace, the primary action, focus rings, section nodes. Nothing else. |
| `wire` | #48C9E8 | secondary diagram nodes, and the LLM step in FinPilot's diagram |
| `signal-bright` | #5CF0B6 | primary button hover only |
| `text` | #E8F0ED | main text |
| `muted` | #91A29C | secondary text |

Signal green is rationed. If a screen has more than three green things on it,
remove one. No gradients, no glows, no neon text shadows.

## Type

- **Space Grotesk** (`font-display`): headings and the name. Weight 500. Tight
  tracking (−0.02em to −0.04em at display sizes). Sentence case always.
- **Inter** (`font-sans`): body. 17px / 1.65. Max line length `max-w-measure` (36rem, about 68 characters).
- **JetBrains Mono** (`font-mono`): only for things that are actually technical:
  technology names (`Tag`), dates, diagram labels, config values like
  `ALLOW_EXTERNAL_LLM=false`. Never for section labels or decoration.

Scale (Tailwind classes): `text-xs` 13, `text-sm` 15, `text-base` 17, `text-lg`
21, `text-xl` 26, `text-2xl` 33, `text-3xl` fluid 36–52, `text-title` fluid 44–64 (page titles),
`text-display` fluid 48–108.

### Don'ts

- No ALL-CAPS labels or tracked-out eyebrows above headings.
- No colouring or italicising one word in a headline.
- No `→` appended to link text. Lucide `ArrowUpRight` is allowed on external links only.
- No `A · B · C` meta strings. Use separate elements with spacing.
- No 01/02/03 numbering unless the content is a real sequence (the hero trace
  and FinPilot's pipeline are; sections are not).

## Layout

- `Container`: max 76rem, padding 20/32/48px. Everything aligns to it.
- `Section`: 12-column grid on `lg`. Title in the left 4 columns (sticky),
  content in the right 8. Stacked below `lg`. All sections use it; don't make
  a new section wrapper.
- Left-aligned everywhere. Nothing centred except inside diagram nodes.
- Vertical rhythm: sections `py-20 sm:py-24`. Within a section, 2.5rem between
  blocks, 1rem between a heading and its body.
- Radius: 3px on buttons, 2px on tags, 4px on panels. Nothing rounder.
- Borders over shadows. No drop shadows.
- Avoid the identical-card grid. Lists of things are rows separated by
  hairlines (`border-line`), not boxes.

## Motion

- One orchestrated moment: the hero trace drawing itself on load (≈1.8s,
  `ease-out-quart`), each node lighting as the trace reaches it.
- No scroll-triggered fade-ups on sections. No hover lift on cards.
- Motion that responds to the user is fine: hover colour changes (150ms),
  the mobile menu, a disclosure opening.
- `MotionProvider` sets `reducedMotion="user"`. Any custom animation must also
  check `useReducedMotion()` and render the end state.

## Components

| Component | Path | Notes |
| --- | --- | --- |
| `Container` | `components/ui/container.tsx` | page width |
| `Section` | `components/ui/section.tsx` | every home-page section |
| `ButtonLink`, `ButtonAnchor` | `components/ui/button.tsx` | `primary` once per view; external anchors get `noopener noreferrer` automatically |
| `Tag` | `components/ui/tag.tsx` | technology names |
| `ResumeActions` | `components/ui/resume-actions.tsx` | view + download |
| `GitHubIcon`, `LinkedInIcon` | `components/ui/brand-icons.tsx` | lucide 1.x has no brand marks |

## Accessibility floor

- Visible focus on everything (global `:focus-visible` ring in signal).
- Colour contrast: `muted` on `ink` is 7.4:1, fine for body; never use `line`
  for text.
- Every decorative SVG is `aria-hidden`. Diagrams that carry meaning also exist
  as an ordered list for screen readers.
- Headings in order: one `h1` per page.
- Works at 320px wide.
