# Polish audit: production pass

Owner: design lead (Opus). Date: 2026-12-07. Build audited: the production server on
`:3100` (branch `feat/portfolio-v1`).

Method: Impeccable (`skill/reference/audit.md`, `polish.md`, `critique.md` +
`critique-rubric.md`, `craft-floor.md`, `layout.md`, `typeset.md`, `harden.md`,
`adapt.md`, `animate.md`, `clarify.md`, `foundations.md`). Evidence: Playwright screenshots at
1440 / 1024 / 768 / 390 / 320 for `/`, `/work/*`, `/resume` and an unknown URL; keyboard
Tab order on desktop and in the mobile menu; touch target sizes at 390 (`isMobile`, `hasTouch`);
`reducedMotion: "reduce"`; hover on project rows; horizontal overflow at 320 (none on any page);
`npx impeccable@4.13.2 detect --json` on `/`, `/work/finpilot`, `/work/aquaai`, `/resume`.

`docs/DESIGN_SYSTEM.md` is binding. Nothing below changes the palette, the font families, the
hero trace concept or the engineering grid. No item adds a fact; the copy edits are marked
**[copy]** and only reword or remove text that's already there.

---

## 1. Scores

> DEGRADED: single-context (delegated read-only run). Design review and detector evidence were
> gathered by one agent, so the detector output may have influenced the judgement.

### Audit health (audit.md)

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 3 | Unknown URLs render Next's default **white** 404. The focus ring fades in from the text colour because `transition-colors` animates `outline-color`. Footer links are 19px tall on touch screens. |
| 2 | Performance | 3 | Lean. One authored animation, `next/font`, no images. The full `motion` bundle ships for a single SVG draw. |
| 3 | Theming | 3 | Tokens are used everywhere except raw hex in the hero SVG and the primary button's hover colour. |
| 4 | Responsive | 3 | No overflow at 320. The header name wraps to two lines at 320, the email breaks mid-word below 400, the hero stacks four CTA rows on phones, and the gutter node is clipped at 1024–1215. |
| 5 | Implementation integrity | 3 | A coherent, product-specific system. Drift: nested cards in `SystemFlow`, a side-stripe on Recognition, green over-used on case-study Status, and a case-study measure of about 86 characters. |
| **Total** | | **15/20** | **Good**: fix the weak spots, no overhaul needed |

**Implementation integrity verdict: PASS.** The circuit-trace idea runs through the hero, the
gutter nodes and the diagrams, and no unrelated product could reuse this page unchanged. What's
left is drift from the site's own rules (signal rationing, no side stripes, borders over nested
boxes, 65–75 character measure), not a missing concept.

### Design critique (critique.md, Nielsen 0–4; Experience mode)

| # | Heuristic | Score | Next point from |
|---|---|---|---|
| 1 | Visibility of system status | 3 | A13 (header `aria-current`), B9 (case-study TOC active state) |
| 2 | Match with the real world | 4 | — |
| 3 | User control and freedom | 3 | A7 (mobile menu closes on outside tap), A15 + B11 (consistent back links) |
| 4 | Consistency and standards | 3 | A15, A10, B5, B6 |
| 5 | Error prevention | 3 | A3 (one clear resume path) |
| 6 | Recognition over recall | 4 | — |
| 7 | Flexibility and efficiency | n/a | Portfolio, Experience surface |
| 8 | Aesthetic and minimalist design | 3 | A3, B3, B4, B6 |
| 9 | Error recovery | 1 | **B1** (designed 404), B2 (error boundary) |
| 10 | Help and documentation | n/a | Portfolio, Experience surface |
| **Total** | | **24/32 (75%)** | **Good** |

**Cognitive load:** 1 of 8 checks fails (minimal choices). The hero offers 4 actions, and
"Resume" appears 3 times above the fold (header, View resume, Download resume). A3 brings that
to 3.

**Emotional journey:** the peak is right, since the hero trace drawing itself is the memorable
moment. The end is the weak point. The page ends cleanly at Contact, but any broken link drops
the visitor onto a stark white Next.js error, which is the opposite of "sweat the pixels".

**Personas:**
- *Riley (recruiter on a phone):* sees 4 stacked buttons before the trace. The email wraps as
  `akshayprasad510@gmail.` / `com`, which is easy to mistype.
- *Casey (mobile, one thumb):* the footer links (19px), the menu button (36px) and the "All work"
  back link (23px) are all under 44px.
- *Sam (keyboard / screen reader):* Tab order is logical, the skip link works and the diagrams
  have sr-only lists. The case-study TOC never says where you are.

**Strengths to keep:** the hero trace, including its reduced-motion path, which renders the end
state at once. The sr-only ordered lists behind every diagram. The hairline rows instead of a
card grid. A real `<table>` for hackathons with a mobile list.

### Detector findings (verified)

| Rule | Page | Real? | Fix |
|---|---|---|---|
| `overused-font` | all | Ignored: the font decision is pending with Akshay | — |
| `line-length` | `/work/finpilot` | **Real.** Measured 83–86 characters per line: `max-w-[65ch]` in Inter is about 697px, because `ch` is the width of "0" | A1 + B7 |
| `nested-cards` | `/work/*` (5–6 instances each) | **Real.** `SystemFlow` puts bordered `bg-surface` nodes inside a bordered, rounded `bg-ink` frame | B3 |
| — | `/`, `/resume` | No findings other than font | — |

---

## 2. Fix list

Severity follows audit.md: **P0** blocks or breaks, **P1** fails WCAG AA or is a significant
defect, **P2** is polish. Line numbers are against the current tree.

### Package A: shell, hero, about, experience, resume, shared UI, tokens

Files: `src/app/globals.css`, `src/app/page.tsx` (gutter only), `src/components/sections/hero.tsx`,
`about.tsx`, `experience.tsx`, `src/components/hero/*`, `src/app/resume/*`,
`src/components/layout/*`, `src/components/ui/*`, `docs/DESIGN_SYSTEM.md`.

**A1 · P1 · Measure and page-title tokens.** `src/app/globals.css`, inside `@theme`. *(B7 and
B10 use these classes, so land A1 first.)*
```css
/* Reading measure: about 68 characters of Inter at 17px. 65ch renders ~85 because ch = width of "0". */
--container-measure: 36rem;          /* -> max-w-measure */
/* Page titles (case study h1, resume h1): 44px on phones, 64px from ~930px wide. */
--text-title: clamp(2.75rem, 1.9rem + 3.6vw, 4rem);
--text-title--line-height: 1;
```
Then in `docs/DESIGN_SYSTEM.md` → Type: replace "Max line length 65ch (`max-w-[65ch]`)" with
"Max line length `max-w-measure` (36rem, about 68 characters)". Add `text-title` to the scale
line. Ref: craft-floor.md "Type: body measure 65-75ch"; typeset.md.

**A2 · P1 · The focus ring must not fade in from the text colour.** `globals.css`, `@layer base`,
next to the `:focus-visible` rule (line 72). `transition-colors` animates `outline-color`, so for
150ms the ring is drawn in `currentColor`; on the primary button that is ink, which is invisible.
Add:
```css
a, button, summary, [tabindex] { outline-color: var(--color-signal); }
```
Ref: audit.md Accessibility "missing focus indicators"; craft-floor.md "Browser surfaces: focus
rings".

**A3 · P1 · One resume action in the hero.** `src/components/sections/hero.tsx` lines 31–39. The
header already has "Resume" (view). Replace `<ResumeActions />` with a single download button.
Remove the `ResumeActions` import and import `ButtonAnchor` and `Download` instead:
```tsx
<div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
  <ButtonLink href="/#work" variant="primary">Explore projects</ButtonLink>
  <ButtonAnchor href={site.resume.file} download={site.resume.downloadName}>
    <Download aria-hidden="true" />
    Download resume
  </ButtonAnchor>
  <ButtonLink href="/#contact" variant="quiet" className="ml-1 sm:ml-2">Contact</ButtonLink>
</div>
```
At 390 this is 2 rows instead of 4. Ref: critique-rubric.md Working-memory rule ("1 primary,
1–2 secondary"); layout.md hierarchy.

**A4 · P1 · Header at 320px.** `src/components/layout/site-header.tsx`.
- Line 41: `gap-6` → `gap-3 sm:gap-6`.
- Line 42: add `whitespace-nowrap` to the name link.
- Line 61, the Resume link: `px-3` → `px-2.5 sm:px-3`. Line 63, the `FileText` icon:
  `className="size-4"` → `className="hidden size-4 min-[400px]:block"`.
- Lines 66–68, the menu button: `size-9` → `size-11 -mr-2.5` (44px target, kept optically flush
  with the container edge).
Ref: adapt.md (touch targets ≥44px); craft-floor.md "fix overflow at every breakpoint".

**A5 · P1 · Footer touch targets.** `src/components/layout/site-footer.tsx` lines 11–26. Each
`<a>`: add `inline-block py-3 sm:py-1`. Change `<ul className="flex gap-6">` → `<ul className="-my-3
flex gap-6 sm:my-0">` so the visual rhythm doesn't change. Measured today: 19px tall. Ref:
audit.md Responsive "touch targets"; adapt.md.

**A6 · P1 · The gutter node is clipped between 1024 and 1215px.** At `lg` the container is
full-width, so the hairline sits at viewport x=0 and the node is cut in half (see the 1024
screenshot). Move the trace into the container padding.
- `src/app/page.tsx` line 22: `left-0` → `left-6`.
- `src/components/ui/section.tsx` line 27: `-left-[calc(3rem+4px)]` → `-left-[calc(1.5rem+3.5px)]`
  (node centre at 24.5px, which is the hairline's centre).
Ref: polish.md "Fix optical as well as mathematical alignment".

**A7 · P2 · Mobile menu.** `site-header.tsx`.
- Line 38: when `open`, use a solid `bg-ink` instead of `bg-ink/85 backdrop-blur-md`. The hero's
  green button currently bleeds through the open menu. The ternary becomes `open ? "border-line
  bg-ink" : scrolled ? "border-line bg-ink/85 backdrop-blur-md" : "border-transparent
  bg-transparent"`.
- In the `open` effect (lines 28–33), also close on an outside pointer press:
  `const onDown = (e: PointerEvent) => { if (!headerRef.current?.contains(e.target as Node))
  setOpen(false) }` on `pointerdown`, with a `useRef<HTMLElement>(null)` on `<header>`. Also
  close when the viewport reaches `md` (`matchMedia("(min-width: 48rem)")` change → `setOpen(false)`).
Ref: craft-floor.md "Glass and blur as decoration"; harden.md interrupted states.

**A8 · P2 · Hero grid has a hard bottom edge.** `hero.tsx` line 7. The mask is still about 20%
opaque where the hero's `overflow-hidden` cuts it off, so a horizontal line shows above About.
Tested in the browser:
```ts
const gridMask = "radial-gradient(ellipse 100% 75% at 30% 30%, #000 35%, transparent 80%)";
```
Ref: polish.md layout; DESIGN_SYSTEM "the faint engineering grid" (kept, tuned only).

**A9 · P2 · Experience bullets are invisible.** `src/components/sections/experience.tsx` line 26:
`border-line` → `border-muted/70`. `#23332F` on `#080B0D` is about 1.3:1, so the markers read as
rendering dust. This matches the case-study bullets (`border-muted`). Ref: craft-floor.md
"Contrast"; DESIGN_SYSTEM "never use `line` for text".

**A10 · P2 · Hard-coded colours.**
- `src/components/hero/idea-trace.tsx` lines 78, 84–85, 91, 109–110, 113–114, 117, 125: replace
  the `fill`/`stroke` hex attributes with token variables, e.g. `fill="var(--color-ink)"`,
  `stroke="var(--color-line)"`, `stroke="var(--color-signal)"`.
- `src/components/ui/button.tsx` line 10: `hover:bg-[#5cf0b6]` → add the token
  `--color-signal-bright: #5cf0b6;` to `@theme` in `globals.css` with the comment `/* primary
  button hover only */`, and use `hover:bg-signal-bright`. Document it in DESIGN_SYSTEM.md's
  token table.
Ref: audit.md Theming "Hard-coded colors"; polish.md "missing token".

**A11 · P2 · Ship only the motion features used.** The hero is the only animation, and it uses
`motion.path/rect/span` with `pathLength`, `opacity` and `scaleY`.
- `src/components/layout/motion-provider.tsx`: wrap the children in
  `<LazyMotion features={domAnimation} strict>` inside `MotionConfig`.
- `idea-trace.tsx`: `import { m, useReducedMotion }` and replace `motion.` with `m.` (lines 79,
  115, 145, 158).
Verify that `next build` output shrinks the first-load JS on `/`. Ref: optimize.md bundle size.

**A12 · P2 · Section title rides the gutter.** `src/components/ui/section.tsx`. Move the sticky
behaviour from the `h2` to its `header`, so the node and the title stick together and the node
slides down the hairline as you scroll (no new animation, just scroll position).
- Line 24: `className="relative lg:col-span-4"` → `className="relative lg:col-span-4 lg:sticky
  lg:top-28 lg:self-start"`.
- Line 29: remove `lg:sticky lg:top-28`.
Ref: DESIGN_SYSTEM Idea ("every section header sits on it as a small square node"); animate.md
"one authored moment" (this adds none).

**A13 · P2 · Current page in the header.** `site-header.tsx`. Use `usePathname()`. On the Resume
link (line 59), when `pathname === site.resume.page` add `aria-current="page"` and the classes
`bg-signal text-ink`. Ref: critique-rubric.md heuristic 1 "current location".

**A14 · P2 · Themed scrollbar.** `globals.css`, `html` block (line 46): add
`scrollbar-color: var(--color-line) var(--color-ink);`. Ref: craft-floor.md "Browser surfaces:
scrollbars".

**A15 · P2 · Resume page: consistent back link and title.** `src/app/resume/page.tsx`.
- Lines 67–70: replace the quiet `ButtonLink` with the same pattern the case study uses:
  `<Link href="/" className="-my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-muted
  transition-colors duration-150 hover:text-text"><ArrowLeft aria-hidden="true" className="size-4"
  />Home</Link>`. **[copy]** "Back to home" → "Home". This matches "All work"; B11 gives that link
  the same padding.
- Line 71, h1: `text-3xl … tracking-[-0.02em]` → `text-title font-medium tracking-[-0.04em]`
  (same as the case study h1, B10).
- Lines 78–80 (mobile block): **[copy]** don't reuse `<Fallback />`, whose sentence reads as an
  error on every phone. Render `<p className="text-muted">Open the PDF to read it on your
  phone.</p>` followed by `<PdfLinks />`. Keep `<Fallback />` as the `<object>` fallback only.
Ref: polish.md "Keep terminology… consistent"; clarify.md (don't present a design choice as a
failure).

**A16 · P2 · Contact email wraps mid-word.** *Assigned to B (contact.tsx). See B8.*

### Package B: work, recognition, skills, contact, case studies, 404

Files: `src/components/sections/work.tsx`, `recognition.tsx`, `skills.tsx`, `contact.tsx`,
`src/components/work/*`, `src/app/work/[slug]/page.tsx`, `src/app/work/[slug]/not-found.tsx`,
`src/app/not-found.tsx` (new), `src/app/error.tsx` (new).

**B1 · P0 · Designed site 404.** Create `src/app/not-found.tsx`. Unknown URLs today render Next's
built-in page, which forces `body { background:#fff }`, so the site turns white and the header
name is unreadable. The new page is a server component rendered inside the root layout:
```tsx
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" }; // Next injects noindex on not-found itself

const mask = "radial-gradient(ellipse 80% 90% at 20% 40%, #000 30%, transparent 80%)";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0"
        style={{ maskImage: mask, WebkitMaskImage: mask }} />
      <Container className="relative pt-24 pb-32 sm:pt-32">
        {/* A trace that stops short: one lit node, a dim run, an open end. Static. */}
        <svg aria-hidden="true" viewBox="0 0 320 24" className="w-64 overflow-visible" fill="none">
          <path d="M8 12 H200" stroke="var(--color-signal)" strokeWidth={1.5} />
          <path d="M200 12 H260" stroke="var(--color-line)" strokeWidth={1.5} strokeDasharray="4 4" />
          <rect x="0" y="4" width="16" height="16" fill="var(--color-signal)" />
          <rect x="5" y="9" width="6" height="6" fill="var(--color-ink)" />
          <circle cx="266" cy="12" r="4" fill="var(--color-ink)" stroke="var(--color-line)" strokeWidth={1.5} />
        </svg>
        <p className="mt-6 font-mono text-xs text-muted">404</p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-text">
          This page isn&apos;t here.
        </h1>
        <p className="mt-4 max-w-measure text-muted">
          The link may be mistyped, or the page has moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink href="/" variant="primary">Home</ButtonLink>
          <ButtonLink href="/#work">See the work</ButtonLink>
        </div>
      </Container>
    </div>
  );
}
```
Use `app/not-found.tsx` (renders inside the root layout for unmatched URLs), not the experimental
`global-not-found.tsx`, which bypasses the layout. Make `src/app/work/[slug]/not-found.tsx` match: same structure, h1 "That project isn't here.",
buttons "All work" (primary, `/#work`) and "Home". The "404" in mono is a real status code, so it
is allowed. Ref: foundations.md `not-found-page` ("links home, in the product's voice");
harden.md; critique heuristic 9.

**B2 · P2 · Error boundary.** Create `src/app/error.tsx` (`"use client"`). **This Next version
changed the API** (see `node_modules/next/dist/docs/app/api-reference/file-conventions/error.md`):
the props are `{ error, retry }: { error: unknown; retry: () => void }`. Use `retry()`, which
re-fetches and re-renders, not the older `reset`. Log in a `useEffect` with `console.error(error)`.
Same layout as B1 without the SVG. h1 "Something went wrong loading this page.", body "Try again,
or head back to the home page.", buttons: `<button type="button" onClick={() => retry()}>`
styled with the primary classes from `button.tsx` (`inline-flex items-center gap-2 rounded-[3px]
bg-signal px-4 py-2.5 text-sm font-medium text-ink hover:bg-signal-bright`) labelled "Try again",
plus `ButtonLink href="/"` "Home". Read the docs file before writing it. Ref: harden.md error
states; clarify.md "errors name problem and recovery".

**B3 · P1 · Nested cards in the system diagram (detector).** `src/components/work/system-flow.tsx`
line 41. Remove the outer frame (border, radius, fill) so the nodes sit directly on the blueprint
grid, and fade the grid at its edges like the hero. The mask must sit on a separate layer so it
doesn't fade the nodes:
```tsx
<div className="relative py-6 sm:py-8" aria-hidden="true">
  <div className="bg-grid pointer-events-none absolute -inset-x-4 inset-y-0"
    style={{ maskImage: GRID_MASK, WebkitMaskImage: GRID_MASK }} />
  <div className="relative">
    {/* existing md+ and below-md blocks unchanged */}
  </div>
</div>
```
with `const GRID_MASK = "radial-gradient(ellipse 70% 80% at 50% 50%, #000 40%, transparent 100%)";`.
Re-run the detector on `/work/finpilot` and `/work/aquaai` and confirm `nested-cards` is gone.
Ref: craft-floor.md "nested cards are always wrong"; DESIGN_SYSTEM "Borders over shadows… avoid
boxes".

**B4 · P1 · Side stripe on Recognition.** `src/components/sections/recognition.tsx` line 7:
`className="border-l-2 border-signal pl-6"` → `className=""`, i.e. drop the wrapper's classes.
The award already leads through `text-3xl`; the stripe is also a fourth green element on that
screen. Ref: craft-floor.md "A bar down one side… (ban)"; DESIGN_SYSTEM "Signal green is
rationed".

**B5 · P2 · Green rationing on case-study Status.** `src/app/work/[slug]/page.tsx`.
- Line 175 (working bullets): `bg-signal` → `bg-muted`.
- Line 186 (not built bullets): `border-line` → `border-muted` (hollow vs filled carries the
  meaning).
- Line 88 (recognition bullet in the header): keep `bg-signal`, since it's the one green mark
  in that viewport.
Today the Status block shows 7+ green squares alongside the green Finance-engine node and the
primary button. Ref: DESIGN_SYSTEM "more than three green things → remove one"; colorize
restraint in polish.md.

**B6 · P2 · Diagram arrowhead mismatch.** `system-flow.tsx` line 52: `border-t-line` →
`border-t-muted/70`. The wrap-turn arrowhead is currently invisible while the inline arrowheads
(line 66) use `muted/70`. Ref: polish.md "Keep icon families, stroke/weight… coherent".

**B7 · P1 · Measure on case studies (detector `line-length`).** `src/app/work/[slug]/page.tsx`
lines 121, 125, 129, 141, 150, 160, 193: `max-w-[65ch]` → `max-w-measure` (needs A1). Lines 208
and 232: `max-w-[52ch]` → `max-w-[30rem]`. Re-run the detector on `/work/finpilot` and confirm
`line-length` is gone. Ref: craft-floor.md "body measure 65-75ch"; typeset.md.

**B8 · P1 · Contact email wraps mid-word on phones.** `src/components/sections/contact.tsx`
lines 15–21. Remove `break-all`. Change `text-xl` → `text-lg sm:text-xl`. Let the address break
only before the `@`:
```tsx
const [user, domain] = site.email.split("@");
…
<span>{user}<wbr />@{domain}</span>
```
At 390 it then fits on one line; at 320 it breaks as `akshayprasad510` / `@gmail.com`. Ref:
craft-floor.md "Test real copy at every breakpoint"; adapt.md.

**B9 · P2 · Case-study TOC shows where you are.** New client component
`src/components/work/case-nav.tsx` that takes `items: { id; label }[]`. Use one
`IntersectionObserver` over the section ids with `rootMargin: "-20% 0px -70% 0px"`, keeping the
last intersecting id as `active`. Move the `<nav>` markup from `page.tsx` lines 103–116 into it.
The active link gets `aria-current="location"` and `border-signal text-text` instead of
`border-transparent text-muted`. `page.tsx` renders `<CaseNav items={nav} />` inside the
existing `<aside>`. Ref: critique-rubric.md heuristic 1 and "Hidden navigation".

**B10 · P2 · Case-study title hierarchy on phones.** On a phone the h1 (36px) and the h2s (33px)
are nearly the same size.
- `src/app/work/[slug]/page.tsx` line 78: `text-3xl … sm:text-[4rem] sm:leading-none` →
  `text-title font-medium tracking-[-0.04em]` (needs A1).
- `src/components/work/case-section.tsx` line 7: `text-2xl` → `text-xl sm:text-2xl`.
Ref: typeset.md "clear scale steps"; craft-floor.md.

**B11 · P2 · Case-study links: touch targets and cleanup.** `src/app/work/[slug]/page.tsx`.
- Line 71 ("All work", 23px tall): add `-my-2.5 py-2.5`.
- Lines 241–243 (Next project): remove `hover:bg-raised/40` and `transition-colors duration-150`
  from the `Link`. The fill bleeds to the text edge with no padding; the title already turns
  signal on hover.
- Line 206: **[copy]** remove `<span className="text-xs text-muted">Synthetic data</span>`. The
  note on line 208 already says "Runs in your browser on synthetic data".
- Lines 209–215, demo login: `Demo login` is a `<dt>` with no `<dd>`. Restructure:
  ```tsx
  <div className="mt-5 inline-block rounded-[4px] border border-line p-4 text-sm">
    <p className="text-text">Demo login</p>
    <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
      <dt className="text-muted">Email</dt>
      <dd className="font-mono text-xs break-all text-text select-all">{fp.demo.login}</dd>
      <dt className="text-muted">Password</dt>
      <dd className="font-mono text-xs break-all text-text select-all">{fp.demo.password}</dd>
    </dl>
  </div>
  ```
  (`select-all` makes the values easy to copy into the demo.)
- Lines 197–237: when a project has no `links` and isn't FinPilot (Daily Tracker today), there's
  a "Links" section whose only content is "No public repository." Set `hasLinks` (line 53) to
  `Boolean(fp || project.links.length)`. When it's false but `project.codeNote` exists, render the
  note as `<p className="mt-6 text-sm text-muted">` at the end of the "How it works" section
  instead. "Links" then drops out of the TOC on its own.
Ref: adapt.md touch targets; clarify.md (no duplicate labels); polish.md "flow and hierarchy".

**B12 · P2 · FinPilot pipeline chips on phones.** `src/components/sections/work.tsx` lines 29–41.
Below `sm`, the chips wrap and leave dangling connectors at line ends. Add `gap-x-2 sm:gap-x-0` to
the `ol`, and `hidden sm:block` to the connector span (line 38). From 640px up the six chips fit
on one line with connectors (checked at 768). Also line 20: `p-6 sm:p-8` → `p-5 sm:p-8` (at 320
the summary column is 230px). Ref: adapt.md; craft-floor.md "fix overflow".

---

## 3. Work packages

The two packages touch disjoint files. **Dependency:** B7 and B10 use the `max-w-measure` and
`text-title` classes from **A1**. Land A1 first; it's a five-line token commit. Until then those B
classes have no effect, but nothing breaks.

| Package A (dev 1) | Files |
|---|---|
| A1 P1 tokens + doc | `src/app/globals.css`, `docs/DESIGN_SYSTEM.md` |
| A2 P1 focus ring colour | `globals.css` |
| A3 P1 hero CTAs | `src/components/sections/hero.tsx` |
| A4 P1 header at 320 / menu target | `src/components/layout/site-header.tsx` |
| A5 P1 footer targets | `src/components/layout/site-footer.tsx` |
| A6 P1 gutter node clipping | `src/app/page.tsx`, `src/components/ui/section.tsx` |
| A7 P2 mobile menu | `site-header.tsx` |
| A8 P2 hero grid edge | `hero.tsx` |
| A9 P2 experience bullets | `src/components/sections/experience.tsx` |
| A10 P2 hard-coded colours | `src/components/hero/idea-trace.tsx`, `src/components/ui/button.tsx`, `globals.css`, `DESIGN_SYSTEM.md` |
| A11 P2 LazyMotion | `src/components/layout/motion-provider.tsx`, `idea-trace.tsx` |
| A12 P2 sticky section header | `section.tsx` |
| A13 P2 header aria-current | `site-header.tsx` |
| A14 P2 scrollbar | `globals.css` |
| A15 P2 resume page | `src/app/resume/page.tsx` |

| Package B (dev 2) | Files |
|---|---|
| B1 **P0** designed 404s | `src/app/not-found.tsx` (new), `src/app/work/[slug]/not-found.tsx` |
| B2 P2 error boundary | `src/app/error.tsx` (new) |
| B3 P1 nested cards | `src/components/work/system-flow.tsx` |
| B4 P1 side stripe | `src/components/sections/recognition.tsx` |
| B5 P2 green rationing | `src/app/work/[slug]/page.tsx` |
| B6 P2 arrowhead | `system-flow.tsx` |
| B7 P1 measure | `page.tsx` (case) |
| B8 P1 email wrap | `src/components/sections/contact.tsx` |
| B9 P2 TOC active state | `src/components/work/case-nav.tsx` (new), `page.tsx` (case) |
| B10 P2 title hierarchy | `page.tsx` (case), `src/components/work/case-section.tsx` |
| B11 P2 links, next, demo login | `page.tsx` (case) |
| B12 P2 pipeline chips | `src/components/sections/work.tsx` |

`skills.tsx` needs nothing.

### Done when

- `npx impeccable@4.13.2 detect` on `/work/finpilot` and `/work/aquaai` reports only
  `overused-font`.
- At 320, 390, 768, 1024 and 1440: the header name stays on one line, the email doesn't break
  mid-word, the gutter node is whole at 1024, the hero has no grid edge, and `/nope` is dark and
  designed.
- At 390, every interactive element is ≥44px tall or covered by the WCAG 2.5.8 spacing exception,
  measured the same way as this audit: `a,button` bounding boxes.
- Keyboard: the focus ring is signal-green from its first frame. The TOC marks the current
  section. The Resume link shows `aria-current` on `/resume`.
- Reduced motion still renders the finished trace immediately. Re-check this after A11.
- `npm run lint`, `tsc --noEmit` and `next build` pass.

### Not in scope / flagged to the lead

- Font family: the decision is pending with Akshay (detector `overused-font` deliberately ignored).
- The resume PDF on `/resume` shows a phone number in the embedded viewer. This is already an
  open item in `docs/PORTFOLIO_CONTENT.md`; it's a content decision, not a design fix.

---

## 4. Verification (lead design review)

Date: 2026-12-07. Checked against the rendered production build on `:3100` after Packages A and
B landed. Evidence: full-page screenshots at 1440 / 1024 / 768 / 390 / 320 for `/`,
`/work/*`, `/resume` and `/nope`; a Playwright pass for horizontal overflow on every page at every
width (0 everywhere), Tab order and computed `outline-color` on each focus stop, `aria-current` on
`/resume`, TOC state while scrolling every case study at 1440×900, 1024×768 and 1440×1300, the
mobile menu (solid fill, outside tap, resize to `md`), `reducedMotion: "reduce"`, and `a,button`
heights at 390 with `isMobile`/`hasTouch`. `npx impeccable@4.13.2 detect` on `/`, all four case
studies and `/resume` reports only `overused-font`, which is accepted: Akshay kept Space Grotesk /
Inter / JetBrains Mono.

Status key: **verified** = correct in the render as specified. **fixed by lead review** = the
lead changed source after this review; needs a rebuild to show. **still open** = not done.

| ID | Status | Notes |
|---|---|---|
| A1 | verified | `max-w-measure` renders 576px (about 68 characters); `text-title` 44→64px. DESIGN_SYSTEM.md updated. |
| A2 | verified | Every focus stop on `/` computes `outline-color: rgb(54,230,160)` from the first frame. |
| A3 | fixed by lead review | One download action in the hero, as specified. The audit's `ml-1` on the quiet Contact link indented it 4px off the left edge when it wraps to its own row (390). Now `sm:ml-2` only. |
| A4 | verified | Name stays on one line at 320 (28px tall). Menu button 44px. Resume icon hidden below 400px. |
| A5 | verified | Footer links are 44px+ tall on touch; visual rhythm unchanged. |
| A6 | verified | Gutter node whole and centred on the hairline at 1024 and 1440. |
| A7 | verified | Open menu is solid `bg-ink`, no blur. Closes on outside tap and when resized to `md`. |
| A8 | verified | Hero grid fades to the background (pixel-sampled) before the section ends; no edge above About. |
| A9 | verified | Experience bullets visible (`muted/70`). |
| A10 | verified | Hero SVG uses token variables; `signal-bright` token used for primary hover and documented. |
| A11 | verified | `LazyMotion` + `m.*`. Trace animates; with reduced motion the finished trace renders at once. |
| A12 | verified | Header (node + title) is sticky as a unit at `lg`. |
| A13 | verified | Resume link has `aria-current="page"` and the filled state on `/resume`. |
| A14 | verified | `scrollbar-color` set on `html`. |
| A15 | verified | "Home" back link matches "All work"; `text-title` h1; phone copy no longer reads as an error. |
| B1 | fixed by lead review | Dark, designed 404 inside the layout. The audit's grid mask was still ~25% opaque at the container's bottom edge, leaving the same hard line A8 removed from the hero. Mask retuned in both not-found pages so it reaches the background first. |
| B2 | verified (code) | `error.tsx` uses this Next version's `{ error, retry }` API and the primary-button classes. Not triggerable on the production build. |
| B3 | verified | No outer frame; masked grid layer; detector `nested-cards` gone on all case studies. |
| B4 | verified | Recognition side stripe removed. |
| B5 | verified | Status bullets: filled `muted` vs hollow `muted`. One green mark left in the header. |
| B6 | verified | Wrap-turn arrowhead visible (`muted/70`), matches inline arrowheads. |
| B7 | verified | All case-study prose at `max-w-measure`; detector `line-length` gone. |
| B8 | verified | Email on one line at 390+; at 320 breaks only before `@` (`akshayprasad510` / `@gmail.com`). |
| B9 | fixed by lead review | Active state rendered, but the IntersectionObserver band left no item marked on load, and on tall viewports (1440×1300) the last section never lit (Daily Tracker, AutoRasp, AquaAI, FinPilot all ended on the wrong item). `case-nav.tsx` now derives the current item from scroll position: first item by default, last section whose top passed 30% of the viewport, last item at page bottom. |
| B10 | verified | Case h1 44px vs h2 26px on phones. |
| B11 | fixed by lead review | Touch target, Next-project cleanup, duplicate "Synthetic data" removed, Daily Tracker drops "Links" and shows the note under How it works. Demo login restructured; lead added `items-baseline` to the `dl` because the 13px mono values sat above their 15px labels. |
| B12 | verified | No dangling connectors at 390/320; chips connect from 640px. |

Touch targets at 390: the audit's three failures (footer 19px, menu 36px, "All work" 23px) are
fixed. Remaining sub-44px elements (header name 28px, header Resume 37px, quiet "Contact" 31px,
"Arka Estates" 28px, contact email 32px, contact "View / Download resume" 31px) are all ≥24px with
clear spacing, so they meet WCAG 2.5.8 via the spacing exception.

`src/components/ui/resume-actions.tsx` is kept: `contact.tsx` still imports it (`<ResumeActions
compact />`).

### Lead-review source changes (need a rebuild to see)

- `src/components/sections/hero.tsx`: Contact link `className="ml-1 sm:ml-2"` → `"sm:ml-2"`.
- `src/app/not-found.tsx`, `src/app/work/[slug]/not-found.tsx`: grid mask →
  `radial-gradient(ellipse 80% 70% at 20% 30%, #000 25%, transparent 68%)`.
- `src/components/work/case-nav.tsx`: IntersectionObserver replaced with a rAF-throttled
  scroll/resize handler (same markup, same `aria-current="location"` styling).
- `src/app/work/[slug]/page.tsx`: demo-login `dl` gains `items-baseline`.

`npx tsc --noEmit` and `npx eslint .` are clean after these edits.

### Final score

| | Before | After |
|---|---|---|
| Audit health (audit.md) | 15/20 | **19/20**: Accessibility 4, Performance 4, Theming 4, Responsive 4, Implementation integrity 3 (fonts kept by decision; the detector's `overused-font` remains by choice) |
| Critique (Nielsen) | 24/32 (75%) | **29/32 (91%)**: status 4, real world 4, control 4, consistency 4, error prevention 3, recognition 4, aesthetic 3, error recovery 3 |

Still open: none from this audit. Carried over, outside design scope: the phone number inside the
embedded resume PDF (content decision in `docs/PORTFOLIO_CONTENT.md`).
