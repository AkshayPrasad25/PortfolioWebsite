# Design system

Owner: design lead (Opus). Developers build to this; changes to tokens or shared
components go through the design lead.

## Idea

Akshay's pitch is that he takes an idea all the way to a deployed product. The
site draws that literally, once: a circuit trace on an engineering grid that
runs **Idea → Architecture → Code → Deploy** in the hero. That trace is the
memorable thing, and its signal is the spine of the motion language (see Motion). A single hairline continues down the left gutter of the page,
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

- `Container`: `max-w-(--container-page)`. The token is 76rem, 84rem from 112.5rem (1800px) and
  90rem from 140rem (2240px); padding stays 20/32/48px. The home gutter wrapper uses the same token,
  or the section nodes drift off the spine. Reading measures (`max-w-measure`, the 60ch caps) do not
  grow with it.
- Root type steps up on large screens so everything rem-based scales together: 106.25% (17px) from
  112.5rem, 112.5% (18px) from 140rem. Display type reaches 102px at 1920 and 108px at 2560.
- Hero: top-anchored, not centred. Content group at the top, the trace pinned to the bottom, the
  hero capped at `min(100svh - 4rem, 56rem)` so the next section's node peeks above the fold.
- `Section`: 12-column grid on `lg`. Title in the left 4 columns (sticky),
  content in the right 8. Stacked below `lg`. All sections use it; don't make
  a new section wrapper.
- Left-aligned everywhere. Nothing centred except inside diagram nodes.
- Vertical rhythm: `Section` takes `tone`: `default` `py-20 sm:py-24`, `peak` (Work)
  `py-24 sm:py-32 lg:py-40`, `compact` (Skills) `py-16 sm:py-20`. Within a section, 2.5rem between
  blocks, 1rem between a heading and its body.
- Radius: 3px on buttons, 2px on tags, 4px on panels. Nothing rounder.
- Borders over shadows. No drop shadows.
- Avoid the identical-card grid. Lists of things are rows separated by
  hairlines (`border-line`), not boxes.

## Motion

Revised 2026-12-08: Akshay asked for richer motion. This replaces the earlier "one orchestrated
moment" rule. Full spec, tokens and primitives: `docs/MOTION_AND_FINISH_PLAN.md` sections 2 and 3.

**Update 2026-12-08 (after Akshay's review):** page view transitions (the directional slide and
the project-title morph) and the scroll-driven section-heading rise were removed. Routes now fade
in once (320 ms opacity plus an 8 px rise, `.page-enter`, end state at once under reduced motion);
route changes land at the top without smooth scrolling (`data-scroll-behavior="smooth"` on
`<html>`). Section headings are always static. The nav current-section underline is per link,
exactly the text width, and changes colour only on hover. Recognition shows three Intel awards
(Fearless Innovation ×2, Quality ×1, Results Driven ×1) in the same table component as the
hackathons. Where the text below mentions hand-offs, the morph or heading rises, it is historical.

**Thesis: a signal travels the board.** The hero draws the circuit once (Idea → Deploy, each
node lighting with one ping). As you scroll, the same signal runs down the gutter spine and
lights each section node when it arrives. Section headings surface just before it. Everything
interactive answers with the same material, a 1-px trace that draws under it. Routes hand off
(a short directional slide, with the project title morphing into the case-study title) instead
of cutting.

Rules:

- Transform and opacity only. The one exception is `stroke-dashoffset` on trace SVGs. Colour and
  border-colour transitions are fine for state feedback. Never animate layout properties,
  `clip-path`, filters or shadows (the only exception is the view-transition snapshot blur).
- Text never waits for JavaScript. Load choreography is CSS that starts at first paint. With JS
  off, every word is visible and the trace still draws.
- `prefers-reduced-motion: reduce` gives the end state at once: no load choreography, no scroll
  scrubbing, no loop, no pulses, no page slides. State feedback (underline, indicators, "Copied")
  still changes, instantly.
- Arrivals use `--ease-out-expo` (or `--ease-out-quart` for the trace draw). Exits use
  `--ease-in-quart` and are faster than entrances. No bounce, no elastic.
- Stagger only real sequences (headline lines, pipeline steps, menu items). Total ≤ 400 ms.
- Body copy never animates. No fade-ups, parallax, magnetic or gloss effects, scroll-jacking or
  custom cursors.
- Exactly one loop (the hero idle signal). It runs only while the hero is visible and the tab is
  visible.
- Hover effects only on interactive things. Tags, table rows and chips don't react.
- Scroll-linked effects are CSS scroll-driven animations inside
  `@supports (animation-timeline: view())`. Unsupported browsers get the static design.
- Durations: press 100 ms, colour and exits 160 ms, underline and indicators 280 ms, page
  hand-off 420 ms, headline rise 900 ms, trace draw 1.6 s.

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
