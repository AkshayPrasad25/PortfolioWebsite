# Motion and finish plan: second pass

Owner: design lead (Opus). Date: 2026-12-08. Implementers: two Sonnet developers (Package A,
Package B), working in parallel on disjoint files. Security review by the Opus security agent
after both land.

Build reviewed: the production server on `:3100` (branch `feat/portfolio-v1`, after the 19/20
polish pass). Evidence: Akshay's own screenshot (`/tmp/aud2/akshay-screen-hero.jpg`, Chrome on a
2560-px-wide CSS viewport: the 1120-px content column spans 44% of his screen). Playwright
captures at 2560x1270, 1920x1080, 1440x900 and 390x844. Load filmstrip of the hero trace at
150 ms intervals. DOM measurements. LCP measurement. `npx impeccable@4.13.2 detect` on `/`.
Two throwaway Chrome prototypes to check the CSS techniques below before specifying them.

Method: Impeccable `animate.md`, `delight.md`, `overdrive.md`, `polish.md`, `craft-floor.md`,
`bolder.md`, `layout.md`, `typeset.md`, `critique-rubric.md` and the motion and finish reviewer
contracts.

**Binding.** Fonts, palette and the circuit-trace concept stay. No new facts. FinPilot is never
"multi-agent". No phone number. The FinPilot demo password stays. No new runtime dependencies.
The CSP does not change.

> **Update 2026-12-08 (after Akshay's review):** page view transitions (P9 hand-off, A11, B2), the
> project-title morph and the scroll-driven section-heading rise (A7) were removed. They are
> replaced by a 320 ms page fade-in (`.page-enter` in `globals.css`, keyed by pathname in
> `components/motion/page-enter.tsx`, off under reduced motion), with route changes landing at the
> top instantly. Headings are static. The Intel awards are now three (Fearless Innovation ×2,
> Quality ×1, Results Driven ×1), shown with the hackathons in one shared `RecordTable`. B-X8's
> thin case-study layout is withdrawn: every case study uses the same layout. Sections below
> that describe the removed motion are kept as history.

---

## 1. Critique: what keeps it from feeling senior-built

### What it gets right (keep)

- The idea: a circuit trace from Idea to Deploy, with a hairline spine and section nodes. It is
  specific to Akshay. No other portfolio could reuse it unchanged.
- Restraint: one accent colour, hairline rows instead of cards, honest content, real
  accessibility work (sr-only lists behind every diagram, a real table, focus rings).
- The type pairing and scale are good at 1440.

### What holds it back

1. **It doesn't scale up on wide screens. This is what Akshay sees.** Measured on `/`:

   | Viewport | Content width | Share of screen | Display size | Empty band above h1 (below header) |
   |---|---|---|---|---|
   | 2560x1270 (Akshay) | 1120 px | 44% | 96 px | 261 px |
   | 1920x1080 | 1120 px | 58% | 96 px | 166 px |
   | 1440x900 | 1120 px | 78% | 96 px | 76 px |

   The display size stops growing at about 1300 px. The container stops at 76rem. The hero is
   vertically centred (`justify-center` in a `100dvh` box), so on a tall monitor the band above
   the name is as big as the one below the trace. On his screen the page reads as a small card
   floating in a black field: quiet, not "sick".
2. **Motion: one authored moment, then nothing.** After the hero trace finishes, the remaining
   6,000 px are fully static. The spine is a dead hairline, every section node looks the same, and
   nothing tells you how far through the path you are. The concept promises a signal travelling
   the board, and the page never delivers it.
3. **The one moment has a bug.** While the hero trace draws, a stray lit segment appears *ahead*
   of the drawing tip, just left of the Deploy node (filmstrip frames 2 to 7). Cause, confirmed in
   an isolated Chrome prototype: `vectorEffect="non-scaling-stroke"` combined with
   `pathLength`-normalised dashes. Chrome works out the dash pattern in screen units while
   `pathLength` assumes user units, so the dash and gap are too short and the pattern repeats.
   The same path without `vector-effect` draws correctly.
4. **The trace waits for JavaScript.** It's a `framer-motion` client component: it waits for
   hydration, then a further 300 ms delay. On a slow connection the board sits unlit, and without
   JS it never lights.
5. **Interaction language is inconsistent and thin.** Project rows change only the name's colour.
   Inline links swap underline colour. Buttons change fill. Nav links change text colour. That is
   four hover dialects, none from the trace world.
6. **No sense of place on the home page.** The header nav never shows which section you're in.
   The case-study TOC does, but its indicator jumps instead of travelling.
7. **Hard cuts between routes.** Clicking a project replaces the whole screen with nothing to tie
   the row you clicked to the page you land on.
8. **Rhythm is monotone at length.** Every section has the same `py-20 sm:py-24` and the same
   4/8 split, so Work (the peak) has the same weight as Skills.
9. **Typography details.** The copy uses straight apostrophes throughout (`Let's`, `I'm`,
   `isn't`). Display lines are not optically aligned.
10. **Framework warning.** `/work/[slug]` awaits `params` above any Suspense boundary
    (`page.tsx:48`), which triggers the `instant-shell-url-data` insight (section 5, B1).

Detector: one finding, `overused-font`. The fonts were kept by Akshay's decision, so it's accepted.
LCP today is 168 ms at 1920, on the headline span. That's the baseline we must not regress.

### Scores (critique-rubric.md, Experience mode; heuristics 7 and 10 are n/a, so /32)

I'm scoring stricter than the last audit: it scored 1440 only, and it didn't count interaction
language as a consistency problem.

| # | Heuristic | 2560/1920 | 1440 | 390 | Next point from |
|---|---|---|---|---|---|
| 1 | Visibility of system status | 3 | 3 | 3 | A8 (nav shows current section), A6 (spine progress) |
| 2 | Match with the real world | 4 | 4 | 4 | – |
| 3 | User control and freedom | 4 | 4 | 4 | – |
| 4 | Consistency and standards | 3 | 3 | 3 | A1/P5: one hover language (the trace underline) |
| 5 | Error prevention | 3 | 3 | 3 | B8 (copy buttons for the demo login) |
| 6 | Recognition over recall | 4 | 4 | 4 | – |
| 8 | Aesthetic and minimalist design | **2** | 3 | 3 | A2 + A3 (scale and hero composition) |
| 9 | Error recovery | 3 | 3 | 3 | B10 |
| | **Total** | **26/32 (81%)** | **27/32 (84%)** | **27/32 (84%)** | |

Audit health (audit.md): **18/20**. Responsive drops from 4 to 3 because of wide-screen scale.
Implementation integrity stays at 3 because of the trace bug. Accessibility, Performance and
Theming stay at 4.

Craft-floor motion check: **fails** "one authored moment, not scattered effects", but on the
other side. There is one moment, and it's buggy and gated on hydration. Everything else is inert,
which reads as unfinished.

Target after this pass: 30/32 at every width. Audit health 20/20. The motion reviewer returns
`ship` on the captures in section 6.

---

## 2. Motion thesis

> **A signal travels the board.** The hero draws the circuit once. Then, as you scroll, the same
> signal runs down the spine and lights each section's node as it arrives. Every interactive
> thing answers in the same material: a 1-px trace that draws under it. Routes hand off instead
> of cutting.

- **Focal moment:** the hero load sequence: the headline surfaces line by line, then the trace
  draws Idea → Deploy, each node lighting with one ping.
- **Continuity:** the spine fill linked to scroll, the section nodes lighting, the section
  headings surfacing as the signal approaches, the project title morphing into the case-study
  title, and directional page hand-offs.
- **Feedback:** the trace underline on hover and focus, the nav's travelling indicator, press
  feedback on buttons, a "Copied" state.
- **Budget:** at most one autonomous loop (the hero idle signal, which runs only while the hero is
  visible). Everything linked to scroll runs on the compositor as CSS scroll-driven animation. No
  scroll listeners for visuals.

**Not doing:** fade-ups on body content, parallax, magnetic buttons, a gloss sweep on buttons,
scroll-jacking or smooth-scroll libraries, bounce or elastic easing, text scramble, a custom
cursor. Body copy never animates. Only titles, the trace and interactive affordances move.

### Rules (these replace DESIGN_SYSTEM.md's old "one orchestrated moment" rule)

1. **Transform and opacity only**, with one sanctioned exception: `stroke-dashoffset` on the
   trace SVGs. Those are small, isolated, paint-only, and the trace is the material. No animating
   `width`, `height`, `top`, `left`, margins, `clip-path`, filters or `box-shadow`. Colour and
   border-colour transitions are allowed for state feedback (as today).
2. **Text never waits on JavaScript.** Load choreography is CSS `@keyframes` that starts at first
   paint. Effects driven by JS only add or decorate. With JS off, every word is visible and every
   trace shows its finished, static state.
3. **Reduced motion means the end state at once.** Inside
   `@media (prefers-reduced-motion: reduce)`: no load choreography, no scrubbing, no loop, no
   pulse, no page slide. State changes (hover underline, nav indicator, "Copied") still happen,
   with zero-duration transitions.
4. **Exits are faster than entrances.** Arrivals decelerate (expo or quart out). Retractions
   accelerate (quart in).
5. **Stagger only real sequences** (headline lines, pipeline steps, menu items). Total stagger is
   capped at 400 ms.
6. **Loops stop when offscreen or when the tab is hidden.** There is exactly one loop.
7. **Hover effects only where the thing is interactive.** Tags, table rows and skill chips never
   react to hover.

---

## 3. Motion system

### Tokens (Package A adds these to `globals.css`. All packages use only these.)

Declared in `@theme static` (so the Tailwind utilities `ease-out-expo` and so on exist) **and**
mirrored as plain custom properties on `:root`, so that CSS Modules (Package B) can use
`var(--…)` without `@reference`.

| Token | Value | Use |
|---|---|---|
| `--ease-out-quart` | `cubic-bezier(0.25, 1, 0.5, 1)` | trace draw (existing) |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | arrivals: line rise, underline draw, menu open, page enter |
| `--ease-in-quart` | `cubic-bezier(0.5, 0, 0.75, 0)` | exits and retractions |
| `--ease-in-out-quart` | `cubic-bezier(0.76, 0, 0.24, 1)` | things travelling between two rest positions (nav indicator, TOC indicator, morph) |
| `--dur-press` | `100ms` | press feedback |
| `--dur-quick` | `160ms` | colour feedback, all exits |
| `--dur-base` | `280ms` | underline draw, indicator travel, menu open |
| `--dur-page` | `420ms` | page hand-off, title morph |
| `--dur-rise` | `900ms` | hero headline line rise |
| `--dur-trace` | `1600ms` | hero trace draw |
| `--rise-sm` | `0.5rem` | the distance for P4 Surface |
| `--slide-page` | `24px` | page hand-off distance |
| `--stagger` | `90ms` | the step between items in a sequence |
| `--trace-head` | `60%` | the "signal line": the viewport height where the scroll signal sits (documentation; the CSS uses `40vh` offsets derived from it) |

### Primitives

| ID | Name | What it does | Values | Used in | Reduced motion |
|---|---|---|---|---|---|
| P1 | **Draw** | An SVG path draws itself via `pathLength="1"`, `stroke-dasharray: 1 1`, `stroke-dashoffset: 1 → 0`. **No `vector-effect`.** | `--dur-trace`, `--ease-out-quart`, 500 ms delay in the hero; 900 ms, `--ease-out-expo` elsewhere | hero trace (A4), 404 trace (B10) | dashoffset 0, no animation |
| P2 | **Light + ping** | A node fills with signal at the time the draw reaches it, and a 1-px outline square scales 1 → 2.4 while fading 0.6 → 0, once | fill 200 ms `--ease-out-expo`; ping 600 ms `--ease-out-expo` | hero nodes (A4), gutter nodes (A6), gutter terminal node (A6) | lit, no ping |
| P3 | **Rise** | A line of display text rises from below a clip edge: wrapper `overflow: clip` (**not** `hidden`), child `translateY(105%) → 0`. Wrapper has `padding-block-end: 0.12em; margin-block-end: -0.12em` so descenders aren't cut. | `--dur-rise`, `--ease-out-expo`, stagger `--stagger` | hero h1 lines (load, CSS); section h2 (scrubbed, A7) | no transform |
| P4 | **Surface** | `opacity 0 → 1` + `translateY(var(--rise-sm)) → 0` | 600 ms, `--ease-out-expo` | hero role line, intro, CTA row (A3). Nothing else. | visible, no transform |
| P5 | **Trace underline** | A 1-px signal line at the bottom of an interactive host draws left to right on hover and focus-visible (`scaleX 0 → 1`, origin left). On leave it retracts to the right (origin right). An optional `track` variant shows a resting `line`-coloured hairline under it. | in: `--dur-base` `--ease-out-expo`; out: `--dur-quick` `--ease-in-quart` | project rows, next-project link, contact email, footer links, quiet buttons, case "All work" link | toggles instantly (duration 0) |
| P6 | **Pulse** | A short signal segment travels a connector once when its diagram enters view; nodes it passes flash their border for 240 ms | 260 ms per connector, `--ease-in-out-quart`, 80 ms dwell at each node | SystemFlow (B5); FinPilot pipeline chips on home (B4, border-only variant) | none; static diagram |
| P7 | **Scrub** | CSS scroll-driven animation (`animation-timeline: view()`), linear, inside `@supports (animation-timeline: view())`. Browsers without support show the static end state. | ranges in section 4, A6/A7 | gutter spine fill and head, gutter nodes, section h2 rise | static end state (no fill, nodes as today, headings in place) |
| P8 | **Shift** | One indicator element travels between targets with `transform: translate + scaleX/scaleY`. Positions are measured on mount and resize only. | `--dur-base`, `--ease-in-out-quart` | header nav current-section underline (A8), case TOC (B6) | jumps (duration 0) |
| P9 | **Hand-off** | React `<ViewTransition>` page transitions: old content exits (opacity → 0, `translateX ∓ --slide-page`, 160 ms `--ease-in-quart`). New content enters (opacity 0 → 1 over 260 ms `--ease-out-expo`, 100 ms delay; translate over `--dur-page`). A shared name morphs the project title. Header anchored. | see A11, B2 | home ↔ case study ↔ resume | all view-transition animation durations 0 |
| P10 | **Press** | `:active` → `transform: translateY(1px)` on buttons | `--dur-press`, linear | `ButtonLink`, `ButtonAnchor`, header Resume, copy buttons | kept (1 px, it's feedback, not travel) |
| P11 | **Idle signal** | After the hero draw finishes, a short `text`-coloured dash (length 0.05 of the path) runs along the lit trace once every 7 s, 1.4 s per run. Plays only while the hero is ≥ 35% visible and the tab is visible. | 1.4 s `--ease-in-out-quart`, period 7 s, first run at 3.2 s | hero trace only (A4) | absent |
| P12 | **Grid spotlight** | Fine pointers only: inside the hero, the grid under the cursor brightens within a 280-px radius. Follows with lerp 0.2 per frame and stops its rAF when settled. | fade in 280 ms, out 160 ms | hero only (A12) | absent |

P12 is the first thing to cut if the motion reviewer calls the hero busy.

---

## 4. Finish items beyond motion

**Wide-screen scale (A2, A3).** This is the main fix for what Akshay saw.

- Root type steps up on large viewports. Queries use `rem` so they respect the user's font
  setting:
  `@media (min-width: 112.5rem) { html { font-size: 106.25% } }` (17 px at ≥ 1800 px) and
  `@media (min-width: 140rem) { html { font-size: 112.5% } }` (18 px at ≥ 2240 px). Everything
  rem-based scales together, so the section node and gutter stay aligned. Display reaches 102 px
  at 1920 and 108 px at 2560, inside the craft-floor 6rem cap and the design system's existing
  48 to 108 range.
- Container width becomes a token: `--container-page: 76rem`, `84rem` at ≥ 112.5rem, and `90rem`
  at ≥ 140rem. Content then measures 1326 px at 1920 (69%) and 1512 px at 2560 (59%). Reading
  measures (`max-w-measure`, the `60ch` caps) do **not** grow. The wider container gives the
  trace, the hero and the rail-to-content gap more room, not longer lines.
- Hero composition: top-anchored, not centred. Content group at the top, trace anchored to the
  bottom of the hero. The hero's height is capped so the next section's node peeks above the fold
  on tall screens (a scroll cue that's part of the concept, not an arrow). Numbers in A3.

**Rhythm (A15, B9).** `Section` gets `tone`: `peak` (Work: `py-24 sm:py-32 lg:py-40`), `default`
(unchanged), `compact` (Skills: `py-16 sm:py-20`). The long scroll then has a crest at Work.

**Typography.**
- Typographic apostrophes in display and body copy (`'` → `’` inside prose strings in
  `src/content/*.ts`). Typography only, not a content change. Not inside code-like values
  (`ALLOW_EXTERNAL_LLM=false`), URLs or the demo credentials.
- Optical left alignment of display text: `margin-inline-start: -0.035em` on the hero h1 lines and
  the case-study h1, so the stem of "I" and "F" sits on the same vertical line as the body text
  (Space Grotesk has a wide left bearing at display sizes).
- `font-variant-numeric: tabular-nums` on mono dates (experience, hackathons) so they align
  vertically.
- The hero headline splits into its two phrases at the comma (`"I turn ideas into real,"` /
  `"working products."`). That's the break it already takes at desktop. On phones it turns the
  current "I turn ideas into / real, working / products." into a phrase-correct break.

**Micro-interactions.** The nav shows the current section (A8). The mobile menu animates (A8).
Press feedback (P10). The demo login gets copy buttons with an `aria-live` "Copied" (B8). Back
links nudge their arrow 2 px on hover; the child moves, never the host (B7, A-resume).

**Edge states.** On the 404, the trace draws and stops short (B10). The error page gets the same
broken-trace motif, static (B10). The case-study Suspense skeleton matches the final layout so the
streamed swap causes no shift (B1). With JS off: every page fully readable, the trace drawn by CSS
(P1 needs no JS), no spine fill.

---

## 5. Implementation

Two packages with **disjoint files**. Package A owns the shared contract. B codes against the
names below and doesn't edit any A file. If B needs a change in an A file, B asks A (through the
lead) instead of editing it.

**Landing order:** A lands **A1 + A5** first, as its own commit (tokens, CSS classes, the
`src/components/motion/` exports). B can write code against them straight away, but B's
`tsc`/`build` checks pass only after that commit. Everything else runs in parallel.

**Verification tools** (both packages): the production server on `:3100` is rebuilt by the lead,
not by you. For local checks use `next dev` on another port, or ask the lead to rebuild.
- Stills: `node /home/claude/tools/shot.mjs <url> <out.png> <w> <h> <full 1|0>`
- Load and scroll filmstrip: `node /home/claude/tools/frames.mjs <url> <outPrefix> <w> <h> <n> <stepMs> <reduce 0|1>`
  (writes `<outPrefix>-NN.png` every `stepMs`, then `-scroll-N.png` every 900 px)
- Hero geometry: `node /home/claude/tools/measure.mjs`
- Checks every item needs: `npx tsc --noEmit`, `npx eslint .`, no console errors, and no
  horizontal overflow at 320.

### Shared contract (exact names B can rely on)

**CSS classes (from A1, in `globals.css`, `@layer components`):**

| Class | Put it on | Behaviour |
|---|---|---|
| `trace-host` | the interactive element (`a`, `button`, `Link`) | `position: relative`; drives its `.trace-line` child on `:hover` (inside `@media (hover: hover)`) and `:focus-visible` |
| `trace-line` | an empty `<span aria-hidden>` child of `.trace-host` | absolute, `inset-inline: 0; bottom: var(--trace-offset, -1px); height: 1px; background: var(--color-signal)`, P5 behaviour |
| `trace-track` | an empty `<span aria-hidden>` sibling placed before `.trace-line` | the resting `var(--color-line)` hairline at the same position; `TraceLine track` renders it for you |
| `motion-surface` | any element | P4 on load (hero only; B doesn't use it) |

`--trace-offset` can be set inline by B (for example `style={{ "--trace-offset": "-0.35rem" } as CSSProperties}`)
to sit the line under text.

**React exports from `@/components/motion` (A5):**

```ts
// src/components/motion/in-view.tsx  ("use client")
export function InView(props: {
  as?: "div" | "section" | "figure" | "ol" | "ul" | "li";   // default "div"
  amount?: number;      // fraction visible to count as in view, default 0.35
  once?: boolean;       // default true; false = toggles both ways
  rootMargin?: string;  // default "0px"
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "children">): React.JSX.Element;
// Renders <as data-inview="false"> on the server; IntersectionObserver sets "true".
// Style descendants with Tailwind `group-data-[inview=true]:…` (add `group` yourself)
// or with `[data-inview="true"] .x` in a CSS Module. Does nothing else.

// src/components/motion/trace-line.tsx  (server component)
export function TraceLine(props: { track?: boolean; className?: string }): React.JSX.Element;
// track=false: <span aria-hidden className={`trace-line ${className}`} />
// track=true:  <><span aria-hidden className={`trace-track ${className}`} /><span aria-hidden className={`trace-line ${className}`} /></>

// src/components/motion/page-transition.tsx  (server component)
export function PageTransition(props: { children: React.ReactNode }): React.JSX.Element;
// <ViewTransition enter/exit mapped by type, default="none"> (see A11)
export const NAV_FORWARD: string[]; // ["nav-forward"]  → Link transitionTypes
export const NAV_BACK: string[];    // ["nav-back"]

// src/components/motion/index.ts re-exports all of the above.
```

**View-transition classes (A11, in `globals.css`):** `page-forward`, `page-back` (used by
`PageTransition`), `morph` (B uses it as `share="morph"`), `reveal-enter` (B uses it as
`enter="reveal-enter"` on streamed case content), `skeleton-exit` (B uses it as
`exit="skeleton-exit"`).

**Section prop (A15):** `<Section tone?: "default" | "peak" | "compact">`.

**Tokens:** every `--ease-*`, `--dur-*`, `--rise-sm`, `--slide-page`, `--stagger` from the table
in section 3, on `:root`.

---

### Package A: hero, layout, header and footer, globals, ui/*, about, experience, resume, home page, motion primitives

Files: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`,
`src/app/resume/page.tsx`, `src/components/sections/{hero,about,experience}.tsx`,
`src/components/hero/*`, `src/components/layout/*`, `src/components/ui/*`,
`src/components/motion/*` (new), `src/content/{site,experience}.ts` (apostrophes only),
`package.json` / `package-lock.json` (A13 only), `docs/DESIGN_SYSTEM.md` (Layout section, A16).

**A1. Motion tokens and shared CSS** (`globals.css`). Land this first.
- Add the section 3 token table to `@theme static` (eases, so the utilities exist) and to a
  `:root {}` block in `@layer base` (all tokens).
- Add `.trace-host`, `.trace-line`, `.trace-track` exactly as in the contract:
  - `.trace-line { position:absolute; inset-inline:0; bottom:var(--trace-offset,-1px); height:1px; background:var(--color-signal); transform:scaleX(0); transform-origin:right; transition:transform var(--dur-quick) var(--ease-in-quart); pointer-events:none; }`
  - `@media (hover:hover){ .trace-host:hover .trace-line{ transform:scaleX(1); transform-origin:left; transition-duration:var(--dur-base); transition-timing-function:var(--ease-out-expo);} }`
    and the same rule for `.trace-host:focus-visible .trace-line` (outside the hover query).
  - `.trace-track { position:absolute; inset-inline:0; bottom:var(--trace-offset,-1px); height:1px; background:var(--color-line); pointer-events:none }`. `TraceLine track` renders a `trace-track` span followed by the `trace-line` span (two siblings, no pseudo-elements).
- `@keyframes` used by A: `rise` (`translateY(105%)` → `none`), `surface` (opacity 0 and
  `translateY(var(--rise-sm))` → none), `draw` (`stroke-dashoffset: 1` → `0`), `node-light`
  (opacity 0 → 1), `ping` (`scale(1)`, opacity .6 → `scale(2.4)`, opacity 0), `idle-signal`
  (see A4), `spine` and `node-scrub` (A6), `heading-rise` (A7).
- Global reduced motion: `@media (prefers-reduced-motion: reduce){ *,*::before,*::after{ animation-duration:0s !important; animation-delay:0s !important; animation-iteration-count:1 !important; transition-duration:0s !important; scroll-behavior:auto !important; } }`.
  Plus, explicitly, `animation: none` for `.idle-signal`, `.ping` and the P7 scrubbers, so they
  rest in their static state (see A4, A6, A7).
- Accept: the classes and variables appear in computed styles on `/`. A test link with
  `trace-host` + `TraceLine` draws left to right over 280 ms and retracts to the right over
  160 ms (filmstrip at 40 ms). With `reducedMotion: 'reduce'` it toggles in one frame.

**A2. Wide-screen scale** (`globals.css`, `ui/container.tsx`, `page.tsx`).
- `--container-page`: `76rem`, then `84rem` at `@media (min-width:112.5rem)`, then `90rem` at
  `(min-width:140rem)`. Root `font-size` steps to `106.25%` and `112.5%` at the same two queries.
- `Container`: `max-w-(--container-page)` instead of `max-w-[76rem]`. Padding unchanged.
- `page.tsx` gutter wrapper: `max-w-(--container-page)` (it must match Container, or the nodes
  come off the spine).
- Accept (`measure.mjs`): at 2560x1270, content width ≥ 1500 px and display = 108 px. At
  1920x1080, ≥ 1320 px and 102 px. At 1440, unchanged (1120 px, 96 px). Section node centred on
  the spine (±0.5 px) at 1024, 1440, 1920 and 2560. Body text measure still ≤ 75 characters
  everywhere.

**A3. Hero composition and load choreography** (`sections/hero.tsx`).
- Outer: `relative flex flex-col overflow-hidden min-h-[min(calc(100svh-4rem),56rem)]`. Drop
  `justify-center` and the `py-*`.
- Content group: `pt-[clamp(3rem,10svh,8rem)]`. Trace group: `mt-auto pt-12 pb-[clamp(2.5rem,6svh,4.5rem)]`.
- h1 markup (text stays in the DOM, no `aria-label`):
  ```tsx
  <h1>
    <span className="block font-display text-lg text-muted motion-surface" style={{"--delay":"0ms"}}>…name/role as today…</span>
    <span className="mt-6 block max-w-[14ch] text-display font-medium tracking-[-0.04em] text-text">
      {lines.map((l, i) => (
        <span key={i} className="rise-mask block"><span className="rise-line block" style={{"--delay": `${60 + i*90}ms`}}>{l}</span></span>
      ))}
    </span>
  </h1>
  ```
  `lines` = `hero.headline` split after the first `", "` (keep the comma on line 1). Write it so
  that a headline with no comma renders as one line.
  `.rise-mask{overflow:clip; padding-block-end:.12em; margin-block-end:-.12em}`.
  `.rise-line{animation: rise var(--dur-rise) var(--ease-out-expo) var(--delay,0ms) both; margin-inline-start:-0.035em}`.
- Intro `p` and CTA row: `motion-surface` with `--delay` of 300 ms and 390 ms.
  `.motion-surface{animation: surface 600ms var(--ease-out-expo) var(--delay,0ms) both}`.
- Remove nothing else. The CTAs and copy are unchanged.
- Accept:
  - 2560x1270: the name line top sits ≤ 200 px from the viewport top. The gap between the CTA row
    and the trace is 64 to 140 px. The About node is visible above the fold.
  - 1920x1080: CTA-to-trace gap 64 to 140 px.
  - 1440x900: the whole trace and its labels sit above the fold.
  - 390: no change in order; the headline breaks after "real,".
  - Filmstrip (frames.mjs, 1920, 60 ms steps): line 1 then line 2 rise. No descender is cut in
    any frame ("g", "p", ",").
  - LCP (PerformanceObserver, as in section 1) ≤ 250 ms at 1920 on the prod build. If it
    regresses beyond that, change `rise` to start from `translateY(30%)` with no clip and
    re-measure.
  - With JS disabled (`javaScriptEnabled:false`) the full headline is visible after 1 s.

**A4. Hero trace as CSS, with the bug fixed** (`hero/idea-trace.tsx`, new `hero/hero-trace-signal.tsx`).
- Make `IdeaTrace` a **server component**: remove `"use client"`, `m.*` and `useReducedMotion`.
  Keep the geometry, `timeAtProgress` and `nodeDelay`. They now run on the server and output
  inline `style={{ animationDelay }}`.
- **Remove `vectorEffect="non-scaling-stroke"` from every path, stub and via in the board.** Set
  `strokeWidth={1.25}` (user units) on all of them. That's 0.9 px at 768, 1.4 px at 1440 and
  1.9 px at 2560, consistent between the dim and lit layers.
- Lit path: `pathLength={1}`, `strokeDasharray="1 1"`, class `trace-draw`:
  `animation: draw var(--dur-trace) var(--ease-out-quart) 500ms both`. `START` becomes 0.5 and
  `DURATION` becomes 1.6 in `nodeDelay`.
- Node (P2): the lit rect has class `node-light` with
  `animation: node-light 200ms var(--ease-out-expo) <nodeDelay> both`. Add a sibling
  `<rect class="node-ping">` (same size, `fill="none"`, `stroke="var(--color-signal)"`,
  `transform-box: fill-box; transform-origin: center`) with
  `animation: ping 600ms var(--ease-out-expo) <nodeDelay> both`.
- Labels under each node: `opacity .55 → 1` (`node-light`, same delay). They stay readable
  throughout.
- Mobile vertical board: the same timings. The vertical fill line uses
  `transform: scaleY(0 → 1)` (`@keyframes draw-y`), origin top, so it stays transform-only.
- P11 idle signal (desktop board only): a second path on the same `d`, `pathLength={1}`,
  `stroke="var(--color-text)"`, `strokeDasharray="0.05 1"`, class `idle-signal`. Keyframes run
  `stroke-dashoffset` from `0.05` to `-1` over 1.4 s within a 7 s cycle (0% to 20% travel, then
  rest). `animation: idle-signal 7s var(--ease-in-out-quart) 3.2s infinite both;
  animation-play-state: paused`. The board is wrapped in
  `<InView once={false} amount={0.35}>`, and `[data-inview="true"] .idle-signal { animation-play-state: running }`.
  Also pause it when `document.hidden`: `InView` sets `data-inview="false"` on
  `visibilitychange` → hidden. Specify that inside A5.
- Reduced motion: `.trace-draw{stroke-dashoffset:0}`; node lit; no ping; no idle signal.
- Accept:
  - Filmstrip at 1920, 100 ms steps over 2.5 s: **no lit pixel ahead of the drawing tip in any
    frame** (this is the bug fix). Each node lights within ±1 frame of the tip reaching it, with
    one ping. The draw starts ≤ 600 ms after first paint, with or without JS.
  - With JS disabled the trace still draws.
  - `framer-motion` is no longer imported by this file.
  - The idle signal runs when the hero is in view and is paused after scrolling past it (check
    `getAnimations()[0].playState`).

**A5. Motion primitives** (new `src/components/motion/{in-view.tsx,trace-line.tsx,page-transition.tsx,index.ts}`).
Land this first, with A1.
- Exactly the contract above. `InView` uses one `IntersectionObserver` per instance with
  `threshold: amount`. It disconnects on `once` after the first hit. While `once={false}`, it also
  listens to `visibilitychange`. No state re-renders: write `data-inview` through a ref
  (`el.dataset.inview = …`) to avoid React work on every crossing.
- Accept: `tsc` clean. A test page (delete afterwards) shows the attribute flip at the documented
  threshold.

**A6. The spine: a scroll-linked signal with lighting nodes** (`page.tsx`, `ui/section.tsx`).
- In the gutter wrapper (`page.tsx`), inside the existing `.gutter-trace` column, add:
  - `<div class="spine">` (absolute, `inset-y-0`, `w-px`, `overflow: clip`,
    `view-timeline: --spine block`)
  - containing `<div class="spine-fill">` (absolute `inset-0`,
    `background: color-mix(in oklab, var(--color-signal) 55%, var(--color-line))`,
    `transform: translateY(-100%)`)
  - and, at the bottom of `spine-fill`, a 5x5 `spine-head` square in `var(--color-signal)`,
    centred on the line.
  - CSS, all inside `@supports (animation-timeline: view()) and (prefers-reduced-motion: no-preference)`:
    `.spine-fill{ animation: spine linear both; animation-timeline: --spine; animation-range: cover 40vh cover calc(100% - 60vh); }`
    with `@keyframes spine { from{transform:translateY(-100%)} to{transform:translateY(0)} }`.
    The range was verified in a Chrome prototype: the head sits exactly on the 60% viewport line
    for the whole section run.
- Terminal node: at the bottom of the gutter column, a 12x12 square (`border-signal`, `bg-ink`,
  6x6 inner) where the spine ends, level with the end of Contact. It lights (P2) when the fill
  completes: the same `node-scrub` technique below on its own `view()`.
- Section nodes (`ui/section.tsx`): add the class `section-node` to the existing node span, and
  add a sibling lit layer `<span class="section-node-lit" aria-hidden>` (same box,
  `bg-signal`). CSS: `.section-node-lit{opacity:0; animation: node-scrub linear both; animation-timeline: view(); animation-range: cover 40vh cover calc(40vh + 8px)}`
  with `@keyframes node-scrub{ from{opacity:0} to{opacity:1} }`. Verified in a prototype: it lights
  when its centre crosses the 60% line. Because the header is sticky, the node stays lit while
  stuck.
- Fallback (no support, or reduced motion): exactly today's static hairline and outlined nodes.
- No JS. No scroll listeners.
- Accept: `frames.mjs` scroll shots at 1440 and 1920. At every stop, the bottom of the fill is
  within ±2 px of `0.6 * innerHeight` while the gutter spans that line. Nodes above the line are
  lit and nodes below are not. The terminal node lights at the bottom of the page. Performance
  trace while scrolling: no `Layout` events from these elements (compositor only). Firefox, or
  with `reducedMotion: 'reduce'`: looks exactly like today.

**A7. Section heading rise** (`ui/section.tsx`, `globals.css`).
- Wrap the h2 text: `<h2 …><span class="rise-mask block" style="view-timeline: --h block"><span class="heading-rise block">{title}</span></span></h2>`.
  Put the `view-timeline` on the **mask** (the untransformed box), not on the moving span. The
  mask must be `overflow: clip`, not `hidden`, or it becomes the timeline's scroller.
- CSS inside the same `@supports … and (prefers-reduced-motion: no-preference)` block:
  `.heading-rise{ animation: rise linear both; animation-timeline: --h; animation-range: cover 14vh cover 38vh; }`.
  The heading surfaces between 86% and 62% of the viewport, finishing just before the signal
  reaches its node.
- The `lead` paragraph and the section content do **not** animate.
- Accept: at 1440, a scroll filmstrip of 6 shots across About shows the heading rising and
  complete before its node lights. The heading is fully visible at rest in every browser without
  support, and with JS off. No section's body content moves.

**A8. Header** (`layout/site-header.tsx`).
- Current-section indicator (P8, home page only): `IntersectionObserver` over the section
  elements `#about, #experience, #work, #recognition, #skills, #contact`. Current = the last
  section whose top is above 40% of the viewport. If it's `skills` (not in the nav), the indicator
  fades out (opacity, `--dur-quick`). One `<span aria-hidden>` under the nav list (1 px,
  `bg-signal`, absolute `bottom:-6px`, `left:0`, `width:1px`), moved with
  `transform: translateX(${x}px) scaleX(${w})`, origin left. Link offsets are measured on mount,
  on resize and on `document.fonts.ready`. The current link gets `aria-current="location"` and
  `text-text`.
- `style={{ viewTransitionName: "site-header" }}` on `<header>` (A11 suppresses its animation).
- Mobile menu: keep the `hidden` attribute. CSS: `#mobile-nav{ transition: opacity var(--dur-base) var(--ease-out-expo), transform var(--dur-base) var(--ease-out-expo), display var(--dur-base) allow-discrete; } #mobile-nav[hidden]{ display:none; opacity:0; transform:translateY(-6px) } @starting-style{ #mobile-nav:not([hidden]){ opacity:0; transform:translateY(-6px) } }`.
  Closing uses `--dur-quick` and `--ease-in-quart`. Items: `nth-child` `transition-delay` 0, 40,
  80, 120 and 160 ms on open, none on close. Menu and X icons crossfade (opacity, 120 ms), with
  no rotation.
- Resume link: P10 press.
- Accept: scrolling `/` at 1440 moves the indicator under About → … → Contact, travelling in
  280 ms, and it hides on Skills. On `/resume` and `/work/*` there's no indicator. The menu opens
  with stagger and closes faster than it opens. With reduced motion, the indicator jumps and the
  menu toggles instantly. Keyboard: Escape and outside-tap still close the menu. No layout shift
  (CLS 0).

**A9. Buttons** (`ui/button.tsx`).
- All variants: add `active:translate-y-px` and `transition-[color,background-color,border-color,transform]`
  with `duration-150` (transform 100 ms via the `--dur-press` token). Don't use
  `transition-colors` (it animates outline-color, which the last audit fixed in globals).
- `quiet`: remove the `underline` classes. Add `trace-host`, render
  `<TraceLine track className="[--trace-offset:-2px]" />` inside, and keep `py-1`. The rest look
  is the same: a `line` hairline under the text.
- Accept: hero "Contact" and the contact section's "View/Download resume" show the track at rest
  and draw signal on hover and focus. Primary and secondary press down 1 px. Focus ring unchanged.

**A10. Footer** (`layout/site-footer.tsx`). The three links get `trace-host` + `<TraceLine />`
(offset `-2px`). No other change. Accept: hover and focus draw the line. Touch targets stay ≥ 44 px.

**A11. Page hand-off** (`globals.css`, `page.tsx`, `resume/page.tsx`, `motion/page-transition.tsx`).
- `PageTransition` wraps its children in
  `<ViewTransition enter={{"nav-forward":"page-forward","nav-back":"page-back",default:"none"}} exit={{"nav-forward":"page-forward","nav-back":"page-back",default:"none"}} default="none">`.
- Wrap the home page's content in `page.tsx` and the resume page's content in it. Not the layout.
- CSS:
  - `::view-transition{pointer-events:none}`
  - `::view-transition-group(site-header){animation:none; z-index:100}`
  - `::view-transition-old(site-header){display:none}`
  - `::view-transition-new(site-header){animation:none}`
  - `::view-transition-old(.page-forward){animation: var(--dur-quick) var(--ease-in-quart) both vt-out; --vt-x: calc(-1 * var(--slide-page))}`
  - `::view-transition-new(.page-forward){animation: 260ms var(--ease-out-expo) 100ms both vt-in; --vt-x: var(--slide-page)}`
  - `.page-back` mirrored.
  - `@keyframes vt-out{to{opacity:0; translate:var(--vt-x) 0}}` and
    `@keyframes vt-in{from{opacity:0; translate:var(--vt-x) 0}}`.
  - `morph`: `::view-transition-group(.morph){animation-duration:var(--dur-page); animation-timing-function:var(--ease-in-out-quart)}`
    and `::view-transition-image-pair(.morph){animation-name: via-blur}` with
    `@keyframes via-blur{40%{filter:blur(2px)}}`. Blur is allowed here only because the
    view-transition snapshot is an isolated, short-lived layer.
  - `reveal-enter`: `::view-transition-new(.reveal-enter){animation: 260ms var(--ease-out-expo) both vt-rise}`
    with `@keyframes vt-rise{from{opacity:0; translate:0 var(--rise-sm)}}`.
  - `skeleton-exit`: `::view-transition-old(.skeleton-exit){animation: var(--dur-quick) var(--ease-in-quart) both vt-fade-out}`.
  - Reduced motion: `::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*){animation-duration:0s !important; animation-delay:0s !important}`.
- Header links to home sections (`/#about` and so on) from a case page: add
  `transitionTypes={NAV_BACK}` when `pathname !== "/"`.
- Accept: in Chrome, `/` → `/work/aquaai` (B's rows) slides left 24 px and fades. The "All work"
  link slides back right. The header never moves or flashes. Browser Back runs no animation (by
  design). With reduced motion, the swap is instant.

**A12. Hero grid spotlight** (new `hero/hero-grid.tsx`, client; used in `hero.tsx`).
- Mount only if `matchMedia('(hover:hover) and (pointer:fine)')` matches and reduced motion is
  not set. Otherwise render nothing.
- Layer: a wrapper `absolute inset-0` with the **same** `maskImage` as the base grid. Inside it, a
  560x560 `div.bg-grid` whose grid colour is `color-mix(in oklab, var(--color-line) 70%, var(--color-muted))`,
  masked by `radial-gradient(circle closest-side, #000, transparent)`.
- On `pointermove` inside the hero, store the target. A rAF loop lerps 0.2 towards it and sets
  `transform: translate3d(x-280px, y-280px, 0)` and `background-position: ${-(x-280)}px ${-(y-280)}px`,
  so the grid lines stay registered to the base grid. The loop stops when within 0.5 px. Opacity
  goes 0 → 1 on `pointerenter` (280 ms) and → 0 on `pointerleave` (160 ms).
- Accept: grid lines in the spotlight align with the base grid to the pixel (screenshot crop).
  Moving the pointer keeps 60 fps in a Performance trace at 1920 (paint ≤ 2 ms per frame). No
  green anywhere. Not present on touch or with reduced motion.

**A13. Remove framer-motion.** After A4, nothing imports it. Delete
`layout/motion-provider.tsx`, unwrap `MotionProvider` in `layout.tsx`, and run
`npm uninstall framer-motion`. Accept: `grep -r framer-motion src` is empty, the build passes,
and the client JS for `/` shrinks (record the `First Load JS` before and after from the
`next build` output the lead runs).

**A14. Typography** (`content/site.ts`, `content/experience.ts`, `globals.css`,
`sections/experience.tsx`).
- Change `'` to `’` in prose strings only. Check JSON-LD output is still valid.
- `.tabular-nums` on the experience date line.
- Accept: `grep "[a-z]'[a-z]" src/content/{site,experience}.ts` returns only comments.

**A15. Section tone** (`ui/section.tsx`). Add the prop:
`tone?: "default" | "peak" | "compact"` → `peak: "py-24 sm:py-32 lg:py-40"`,
`default: "py-20 sm:py-24"`, `compact: "py-16 sm:py-20"`. The default is unchanged.

**A16. Resume and docs.** `resume/page.tsx`: "Home" back link uses the B7 arrow nudge pattern
(`group` host, `group-hover:-translate-x-0.5` on the icon, `--dur-quick`) and
`transitionTypes={NAV_BACK}`. Then update `docs/DESIGN_SYSTEM.md` Layout: container token,
root steps, Section tones.

---

### Package B: work, recognition, skills, contact, components/work/*, case study route, not-found and error

Files: `src/components/sections/{work,recognition,skills,contact}.tsx`,
`src/components/work/*` (including the new `system-flow.module.css`),
`src/app/work/[slug]/*` (including new files there), `src/app/not-found.tsx`,
`src/app/error.tsx`, `src/content/{projects,skills,recognition}.ts` (apostrophes only).

**B1. Fix `instant-shell-url-data`** (`app/work/[slug]/page.tsx`, new `case-study.tsx`,
`case-study-skeleton.tsx`).

The insight (`node_modules/next/dist/docs/messages/instant-shell-url-data.md` and
`node_modules/next/dist/docs/app/guides/adopting-partial-prefetching.md` § "Move URL data behind Suspense") fires because, with
`partialPrefetching: true`, Next extracts one App Shell per route that every link reuses.
`await params` at the top of the page ties that shell to one URL. `generateStaticParams` does
**not** fix it: a static param still belongs to one URL. The correct fix is the docs' "read params
in the leaf, inside Suspense", not `export const instant = false`. The docs say opting out is
"rarely the right answer" here, and it would make navigation non-instant.

- `page.tsx` becomes **non-async** and never awaits `params`:
  ```tsx
  export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
    return (
      <Container className="pt-12 pb-24">
        <BackLink />   {/* "All work", URL-independent, stays in the shared shell */}
        <Suspense fallback={<CaseStudySkeleton />}>
          <CaseStudy params={params} />
        </Suspense>
      </Container>
    );
  }
  ```
  Keep `generateStaticParams` and `generateMetadata` unchanged. Metadata reads are a separate
  category, and with static params they prerender.
- `case-study.tsx`: `export async function CaseStudy({ params }: Pick<PageProps<"/work/[slug]">, "params">)`.
  It awaits `params`, gets the project through
  `async function getCaseStudy(slug: string) { "use cache"; … }` (so a `prefetch` link can
  resolve it ahead of the click), calls `notFound()` if missing, and renders everything that is
  currently below the back link: `ProjectJsonLd`, header, grid, next-project link.
- `case-study-skeleton.tsx`: the same outer geometry as the real page, so the swap has no layout
  shift. An h1-height block (`h-[1em] text-title w-[6ch]`), a tagline line, a tag row, then the
  12-column grid with a TOC column and three section blocks. All blocks are `bg-surface`
  rectangles with radius 2 px. **No shimmer, no pulse.** A still placeholder suits this world, and
  it's on screen for a frame or two.
- Trade-off to record in `docs/SECURITY_REVIEW.md`'s SEO note: an **unknown** slug now streams the
  not-found UI after a 200 shell, with `<meta name="robots" content="noindex">` (Next docs,
  loading.md "Status codes"). Known slugs are fully prerendered.
- Accept:
  - `next dev`: open `/work/finpilot`, click through to every case study and back. The
    `instant-shell-url-data` insight no longer appears in the terminal or overlay.
  - `curl -s localhost:3100/work/aquaai` (after the lead rebuilds) contains the `<h1>` with
    "AquaAI" in the initial HTML and no skeleton markup.
  - `/work/nope` shows the designed not-found page, and its HTML contains `noindex`.
  - CLS 0 on client navigation (PerformanceObserver `layout-shift`).

**B2. Case-study hand-off and title morph** (`case-study.tsx`, `case-study-skeleton.tsx`,
`page.tsx`, `work/project-row.tsx`, `sections/work.tsx`).
- Wrap the page content (inside the Container) in `<PageTransition>` from `@/components/motion`.
- Title morph: in `ProjectRow`, wrap the `<h3>` text in
  `<ViewTransition name={`case-title-${project.slug}`} share="morph" default="none">`. In
  `CaseStudy`, wrap the `<h1>` the same way with the same name. In the home FinPilot card, wrap
  its `<h3>` with `case-title-finpilot`.
- Streamed reveal: wrap the skeleton in `<ViewTransition exit="skeleton-exit" default="none">` and
  the `CaseStudy` output in `<ViewTransition enter="reveal-enter" default="none">`.
- Link types: `ProjectRow`, the FinPilot "Read the case study" `ButtonLink` and the next-project
  link get `transitionTypes={NAV_FORWARD}` and `prefetch`. The "All work" back link gets
  `transitionTypes={NAV_BACK}`.
- Accept: on the prod build at 1440 (lead rebuild), hover a row for 300 ms, click, and record
  frames every 40 ms. The title travels from its row position to the h1 position over about
  420 ms (with a brief blur at mid-flight). The rest of the page slides left and fades. If no
  morph pair forms (the destination wasn't prefetched), the h1 arrives with `reveal-enter`: that's
  acceptable, but record which happened. Reduced motion: instant swap.

**B3. Project rows** (`work/project-row.tsx`).
- `Link` gets `trace-host` and a `<TraceLine />` as its last child, at `bottom: -1px`, so it
  draws over the next row's top hairline. The name keeps `group-hover:text-signal`. Add the same
  for `group-focus-visible`.
- Accept: hovering a row draws a signal line across its full width in 280 ms, left to right, and
  retracts to the right in 160 ms. Nothing in the row moves. Keyboard focus shows the ring
  **and** the line.

**B4. FinPilot card pipeline** (`sections/work.tsx`).
- `<Section id="work" tone="peak" …>`.
- Wrap the pipeline `<ol>` in `InView` (`as="ol"`, `amount={0.6}`; move the `aria-label` onto
  it). Each chip `span` gets a CSS-Module class with
  `[data-inview="true"] .chip { animation: chip-pass 360ms var(--ease-in-out-quart) calc(var(--i) * var(--stagger) + 200ms) 1 both; }`
  and `@keyframes chip-pass { 40% { border-color: var(--color-signal); color: var(--color-text) } }`.
  The chip returns to its tone border afterwards. `--i` = index. (6 chips → 650 ms total.)
  Put this in `src/components/work/work-motion.module.css`.
- Reduced motion: no animation.
- Accept: scrolling the card into view runs one sweep through Import → Finance engine, exactly
  once. Signal is on at most one chip at a time. Nothing moves.

**B5. SystemFlow signal pulse** (`work/system-flow.tsx`, new `work/system-flow.module.css`).
- Wrap the `aria-hidden` diagram div in `InView` (`amount={0.4}`).
- Desktop: every horizontal connector already has a 1-px line div. Give it `overflow: clip` and
  add a child `span.pulse` (16 px wide, 1 px, `var(--color-signal)`,
  `transform: translateX(-16px)`). For the wrap-turn connector, add pulses on its three segments
  (down, across, down), using `translateY` and `translateX` respectively. Number every connector
  in flow order with `--k` (0…n-2, wrap-turn segments share one `k` with sub-delays 0, 90 and
  180 ms). CSS:
  `[data-inview="true"] .pulse{ animation: pulse-x 260ms var(--ease-in-out-quart) calc(var(--k) * 340ms + 300ms) 1 both }`,
  `@keyframes pulse-x{ from{transform:translateX(-16px)} to{transform:translateX(var(--gap, 2.5rem))} }`.
- Node acknowledgement: each `NodeBox` gets
  `[data-inview="true"] .node{ animation: node-ack 240ms var(--ease-out-expo) calc(var(--k) * 340ms + 300ms + 260ms) 1 both }`
  with `@keyframes node-ack{ 50% { border-color: var(--color-text) } }` (k = the index of the
  connector arriving at it). The first node acks at 300 ms. The tone border returns afterwards.
- Mobile (vertical): one pulse travels the full vertical line (`translateY`, 1.2 s,
  `--ease-in-out-quart`, 300 ms delay), and nodes ack as it passes (delay = 300 ms + i/(n−1) ×
  1200 ms).
- Reduced motion: none of it.
- Accept: at 1440 on `/work/finpilot`, a filmstrip at 80 ms shows one pulse at a time travelling
  Import → … → Finance engine through the turn, about 2.3 s total, exactly once. At 390, the
  vertical pulse runs once. No layout shift. The diagram is static with reduced motion and with JS
  off.

**B6. Case TOC indicator** (`work/case-nav.tsx`).
- Replace the per-item border swap with one indicator (P8): a 1-px-wide `bg-signal` span in the
  `ul`'s left border column, `transform: translateY(${top}px) scaleY(${h})` (origin top), from
  the measured `offsetTop` and `offsetHeight` of the active link (measured on mount, resize and
  `document.fonts.ready`). Keep `aria-current="location"`, the text colour change, and the
  hover-border on non-active items.
- Accept: the indicator travels between items in 280 ms (`--ease-in-out-quart`) while scrolling.
  It jumps with reduced motion. The last item lights at the page bottom (regression check on the
  last audit's B9).

**B7. Case links** (`case-study.tsx`).
- "All work": a `group` host, icon `transition-transform duration-150 group-hover:-translate-x-0.5`.
- Next project link: `trace-host` + `<TraceLine />` at `bottom:-1px` (over the `border-b`).
  The name keeps `group-hover:text-signal`.
- Accept: as in B3. The arrow nudges 2 px left. The host doesn't move.

**B8. Demo-login copy buttons** (`case-study.tsx`, new client `work/copy-button.tsx`).
- `CopyButton({ value, label }: { value: string; label: string })`: a 32x32 icon button (with
  ≥ 44 px hit area via padding or negative margin) beside each `dd`, Lucide `Copy`. On click it
  calls `navigator.clipboard.writeText(value)`, then the icon crossfades to `Check` (120 ms) for
  1.6 s, and a visually hidden `aria-live="polite"` span says "Copied {label}". If the clipboard
  call is rejected, show nothing, so `select-all` still works. `aria-label={`Copy ${label}`}`.
- The password value is unchanged, and so is its display.
- Security note for the Opus security agent: no new permissions. `clipboard-write` needs no
  Permissions-Policy change and nothing is read from the clipboard.
- Accept: works with mouse and keyboard. Screen reader announces "Copied password". With
  reduced motion the swap is instant.

**B9. Contact, Recognition, Skills** (`sections/contact.tsx`, `recognition.tsx`, `skills.tsx`).
- Contact email: remove the `underline` classes, add `trace-host` and
  `<TraceLine track className="[--trace-offset:-0.4rem]" />`. Visually it's the same resting
  hairline, and it draws signal on hover and focus.
- `Skills` → `<Section … tone="compact">`. Recognition stays default. Hackathon dates get
  `tabular-nums`.
- No hover effects on tags, table rows or skill chips (rule 7).
- Accept: email shows a hairline at rest and draws on hover and focus. At 320 the email still
  breaks only before `@`.

**B10. 404 and error** (`app/not-found.tsx`, `app/work/[slug]/not-found.tsx`, `app/error.tsx`).
- Not-found traces: the lit run uses P1 (`pathLength={1}`, `dasharray 1 1`, 900 ms
  `--ease-out-expo`, 200 ms delay). The node lights at 0 ms. The dashed run fades in
  (opacity 0 → 1, 200 ms) at 1000 ms, and the open via at 1100 ms. CSS Module
  `src/app/not-found.module.css` (owned by B). The `[slug]` page imports the same module.
- `error.tsx`: add the same broken-trace SVG, static, above the heading.
- Accept: filmstrip shows the trace running and stopping short of the open end. Static with
  reduced motion. Error page renders the motif (render it in a temporary test route, then remove
  the route).

**B11. Typography** (`content/{projects,skills,recognition}.ts`). Change `'` to `’` in prose
strings only. **Do not touch** `ALLOW_EXTERNAL_LLM=false`, URLs, `demo.login` or
`demo.password`. Accept: as A14. `git diff` shows only apostrophe changes in these files.

---

## 6. Verification and review (lead, after both land)

1. Lead rebuilds `:3100`. Stills at 2560x1270, 1920x1080, 1440x900, 390x844 and 320 for `/`,
   `/work/finpilot`, `/work/aquaai`, `/resume` and `/nope`.
2. Motion captures, normal and `reducedMotion: 'reduce'`, same URL and region, for: hero load
   (1920, 390), spine scroll (1440), project-row hover, title morph + hand-off (1440), SystemFlow
   pulse (1440, 390), nav indicator, mobile menu open and close, and the 404 draw.
3. Spawn `impeccable-motion-reviewer` fresh with: this section 2 thesis, the captures, the
   DESIGN_SYSTEM Motion section, and `craft-floor.md`. At most two rounds. P12 is the first cut if
   the reviewer calls the hero busy.
4. LCP ≤ 250 ms at 1920 (vs 168 ms baseline). CLS 0 on `/` and on client navigation. `detect` on
   all pages: only `overused-font` (accepted).
5. Security agent reviews: `InView`, `CopyButton`, view-transition CSS, removal of the
   framer-motion dependency, the B1 status-code trade-off. CSP is unchanged.
6. Update `docs/POLISH_AUDIT.md` with the re-score.

## 7. Addendum: findings from the full review on Akshay's machine

A second review scrolled every page at 1440 and 375 on Akshay's own PC. Items not already covered above are assigned here. Same packages, same rules.

### Package A additions
- A-X1 Mobile menu: full-screen panel on solid `ink` with a dark backdrop, slide-and-fade in (exit uses quart-in), links staggered per the motion tokens, body scroll locked while open, Escape closes AND returns focus to the menu button (`site-header.tsx` ~line 34). Reduced motion: instant.
- A-X2 `globals.css`: `html { scroll-padding-top: 5rem }` (or equivalent) so keyboard-focused elements never sit under the sticky header.
- A-X3 Header backdrop: when scrolled, make the background opaque enough (e.g. `bg-ink/92` plus blur) that green buttons scrolling underneath don't smear into a green blob.
- A-X4 Skip link: position it so it doesn't cover the name when focused (e.g. below the header bar or left of the container edge).
- A-X5 `/resume` desktop: frame the embedded PDF in a styled panel (title bar with file name, page count "1 page", open/download actions) so Chrome's grey viewer reads as intentional. Mobile: replace the bare two buttons with a styled card (file name, "1 page, PDF", both actions). Do NOT generate an image of the resume.
- A-X6 `package.json` name: "akshay-prasad-portfolio".
- A-X7 Header nav: current-section indicator (already in the plan; confirm it's done).

### Package B additions
- B-X1 `/work/[slug]` unknown slug: give the not-found state its own title ("Project not found") and `robots: { index: false }`, coordinated with the instant-shell fix.
- B-X2 Case study on phones: an "On this page" disclosure (button that expands the section list) at the top of the content, since the side nav is lg-only.
- B-X3 Case nav: hover state must look different from the current item (current = signal bar + text-text; hover = text-text only, no bar).
- B-X4 Project rows: whole-row affordance: ArrowUpRight-free arrow (use lucide `ArrowRight` icon element, not a text arrow) that slides in 4px on hover, plus the trace underline from the plan. No background wash that breaks hairline alignment.
- B-X5 Hackathon table: visible column labels (Date, Event, Result, Project) in small muted text, fixed column widths so rows line up.
- B-X6 Replace the "+5 more" chip with a plain muted text link "and 5 more" or show the full stack wrapped. No template-looking chip.
- B-X7 FinPilot SystemFlow on phones: node cards fill the column width (no empty third).
- B-X8 Daily Tracker case page: it has little content. Tighten the layout for thin case studies: when a project has no decisions and no links, use a compact single-column layout without the sticky side nav so it doesn't look empty. No new content.

---

## 8. Verification (lead, 2026-12-08, prod build on :3100 rebuilt after the fixes below)

Method: Playwright on Chrome (`/usr/bin/google-chrome`) at 2560x1270, 1920x1080, 1440x900, 1024x768,
390x844 and 320x640. Tools: `frames.mjs` and `measure.mjs`, plus scripts for the spine and node scrub, the
title morph (`startViewTransition` hook plus a MutationObserver on `view-transition-name`), the SystemFlow
pulse (visible-pulse count sampled every ~27 ms), the TOC, the menu, the copy buttons, the console and
overflow. I looked at every screenshot myself. `tsc --noEmit` and `eslint .` are clean.

### Fixed in this pass

| Issue | Cause | Fix |
|---|---|---|
| Console: "preloaded using link preload but not used" for two CSS chunks on every page | Three tiny CSS Modules (`system-flow`, `work-motion`, `not-found`) became separate chunks. Next preloaded them for prefetched segments (home, the global not-found) on routes that never applied them. | Moved their ~2 KB into `globals.css` (`.sf-*`, `.pipe-chip`, `.bt-*`, under `@layer components`) and deleted the modules. One stylesheet per page now. Console is clean on every route (the only entry left is the 404 document's own status on `/nope`, which is inherent). |
| Spine fill drifted ahead of the 60% signal line, by up to 75 to 91 px near the bottom | `view-timeline-inset` defaults to `auto`, which takes `scroll-padding-top: 5rem` (A-X2). That shortens the cover range by 80 to 90 px. | `.spine { view-timeline-inset: 0 }`. Now within ±2 px at every stop at 1024, 1440, 1920 and 2560. |
| Title morph never formed (home row to case h1), and the new page never entered | React only names VTs that are in the viewport when it measures them. Next scrolls a pushed route to the top *after* the transition starts, so from mid-page the new h1 was off screen. | New `motion/scroll-reset.tsx`, rendered by `PageTransition`. For a plain same-origin click to another path without a hash (exactly when Next would scroll to the top anyway), it scrolls to the top in the incoming page's layout effect, inside the transition's update callback. Back/forward and hash links are untouched. The pair now forms: `::view-transition-group(case-title-aquaai)` has old and new, with the blur image pair. The same holds for the FinPilot card button. |
| SystemFlow wrap turn: two or three pulses visible at once for ~250 ms | The turn's three segments ran 260 ms each with 0/90/180 ms sub-delays, so they overlapped each other and the next pulse. | The turn's segments now run back to back inside one 260 ms step: 40 ms down, 180 ms across, 40 ms down, linear (`.sf-turn`, `--seg`). Sampled max visible pulses = 1 throughout. The sequence takes ~2.0 s and runs exactly once. |
| Header indicator shrank to the left while fading out on Skills | With no current link, the transform reset to `scaleX(0)` at x=0. | It now fades in place under the last current link (`last` state in `site-header.tsx`). |
| Case study on phones: double hairline (disclosure's bottom border, then Overview's top border) | The `<details>` is the first child, so `first:border-t-0` never applied to Overview. | `max-lg:[details+&]:border-t-0 pt-0` on `CaseSection`. |

### Acceptance checks

| Item | Result |
|---|---|
| A1 tokens, trace classes, reduced-motion block | verified |
| A2 scale: 2560 1512 px / 108 px; 1920 1326 px / 102 px; 1440 1120 px / 96 px. Nodes on the spine | verified |
| A3 hero: name top 200 px at 2560 (limit ≤ 200); About node above the fold at 2560; trace and labels above the fold at 1440; headline breaks after "real,"; JS off: full headline at rest (transform none) | verified |
| A3 LCP ≤ 250 ms at 1920 | verified: 144 to 168 ms (3 runs, on the `rise-line` span). CLS 0 |
| A4 filmstrip, 100 ms steps: no lit pixel ahead of the tip; nodes light as the tip arrives; draws with JS off | verified (contact sheet checked frame by frame) |
| A4 idle signal invisible at rest and with reduced motion (dashoffset 0.05 parks the dash in the gap) | verified |
| A6 spine: fill within ±2 px of the 0.6·innerHeight line; nodes above lit, below unlit; terminal node lights at max scroll at 1024, 1440, 1920 and 2560 (A's `40svh - 6rem` holds: the real footer is ~7.1rem, which only adds margin) | **fixed** (inset), then verified |
| A7 heading rise: done (0 px) before its node lights, at 1440, 2560 and 390. No body content moves | verified. Note: Playwright `fullPage` captures show the h2s hidden, because the capture extends past the layout viewport. That is a capture artifact, not a page bug. |
| A8 nav indicator About → Experience → Work → Recognition → (fades on Skills) → Contact, `aria-current="location"`; none on `/resume` or `/work/*` | verified, plus the fade fix |
| A8 / A-X1 mobile menu: staggered open (items 0.71 → 1 over ~300 ms), closes in ~110 ms, html `overflow: hidden` while open (wheel does not scroll), Escape closes and returns focus to the button, link tap and panel tap close it; reduced motion is instant. Panel lives outside `<header>` (correct: backdrop-filter and view-transition-name would trap a fixed child) | verified |
| A9, A10, B3, B7, B9 trace underlines: all 12 hosts on `/`, 4 on case pages and 3 on `/resume` draw to `scaleX(1)` on hover; the track shows at rest on quiet buttons and the email | verified |
| A11 / B2 hand-off: the old page slides and fades (`vt-out` on `page-forward`); header anchored; title morph forms | **fixed**, then verified. Open (minor): the incoming case page has no `vt-in`. React never assigns `enter` to that `PageTransition`; the new page is revealed under the fading old snapshots and the morphing title. Coming back to home does run `vt-in`. Browser Back has no animation, by design |
| A12 spotlight: not on touch or with reduced motion | verified (the headless desktop pointer mounts it inside an `overflow-hidden` hero, so there is no page overflow) |
| A13 framer-motion gone | verified |
| B1 shell: `/work/nope` titled "Project not found", `noindex, nofollow` | verified. HTTP 200 with noindex, the documented trade-off |
| B4 chip sweep once, B5 pulse (one at a time, once, 390 vertical once) | **fixed** (turn), then verified |
| B6 TOC indicator aligned to the active link at every stop (±1.5 px); last item ("Links") lights at the bottom | verified |
| B8 copy buttons: keyboard Enter copies `demo@finpilot.dev` and the demo password unchanged; status announces "Copied email" / "Copied password"; 32 px button with 44 px hit area | verified |
| B-X2 phone "On this page" disclosure; B-X3 hover vs current; B-X4 row arrow; B-X5 hackathon labels (Date, Event, Result, Project, visible); B-X6 "and 5 more" link | verified |
| B-X8 Daily Tracker: compact single column, no side nav | verified |
| B10 404: trace draws (dashoffset 1 → 0 in ~0.9 s), dashed run and via fade in after; static with reduced motion; error page imports the static variant | verified |
| Reduced motion (`emulateMedia reduce`): hero lines and surfaces at rest at 80 ms, trace drawn, no ping, no idle dash, spine unlit, headings in place, menu and VT instant | verified |
| Keyboard focus: 2 px signal ring on every stop in tab order; skip link first | verified |
| Horizontal overflow at 320, 390, 1024, 1440, 1920 and 2560 on all routes | verified: none |
| `impeccable detect` on `/`, `/work/finpilot`, `/work/aquaai`, `/work/daily-tracker` and `/resume` | only `overused-font` (accepted). `/nope` can't be scanned (the tool refuses HTTP 404 pages) |

### Still open

1. Entering-page slide on forward navigation (see A11 above). Cosmetic: the morph and the exit carry
   the hand-off.
2. Content: the resume PDF on `/resume` shows a phone number in its header line. The site copy has
   none. Akshay should decide whether the PDF should keep it (I didn't touch his file).
3. The motion reviewer round (section 6, step 3) and the security re-check of `scroll-reset.tsx` (a
   capture-phase click listener: it reads only `href` and changes no data) are for the lead to schedule.

### Final scores (critique rubric, /32)

| # | Heuristic | 2560/1920 | 1440 | 390 |
|---|---|---|---|---|
| 1 | Visibility of system status | 4 | 4 | 4 |
| 2 | Match with the real world | 4 | 4 | 4 |
| 3 | User control and freedom | 4 | 4 | 4 |
| 4 | Consistency and standards | 4 | 4 | 4 |
| 5 | Error prevention | 4 | 4 | 4 |
| 6 | Recognition over recall | 4 | 4 | 4 |
| 8 | Aesthetic and minimalist design | 3 | 4 | 3 |
| 9 | Error recovery | 4 | 4 | 4 |
| | **Total** | **31/32** | **32/32** | **31/32** |

Audit health 20/20. The 2560 point held back: the right ~40% of the hero is still empty field, which is
intentional restraint but a little quiet on his screen. At 390, the case pages are long scrolls whose
only motion is the vertical pulse.

Representative captures: `/mnt/project-files/portfolio/motion-hero-2560.png`,
`motion-spine-1440.png`, `motion-menu-390.png` and `motion-finpilot-pulse.png`.
