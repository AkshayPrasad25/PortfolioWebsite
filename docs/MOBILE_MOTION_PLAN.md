# Mobile motion and finish plan

Owner: design lead (Opus). 2026-12-09. Akshay's feedback on the deployed site: on phones, everything
after the hero reads like plain words; it lacks the desktop's motion and sleekness. This plan brings
the desktop's motion language to small screens. It extends `docs/DESIGN_SYSTEM.md` and
`docs/MOTION_AND_FINISH_PLAN.md`; every rule there still holds unless this file says otherwise.

## Why mobile feels flat

Everything that makes the desktop feel alive is gated off below `lg` (1024px) or behind `hover: hover`:

- the gutter spine, its scroll-linked signal, the section nodes and the terminal node (`hidden lg:block`);
- sticky section titles (`lg:sticky`);
- every trace underline (hover only, and phones don't hover);
- the nav's current-section underline (`md` and up).

After the hero, a phone sees static text on black. The fix is to give phones the same material
(the trace, the signal, the nodes), shaped for a narrow, touch, scroll-only screen.

## Hard constraints (unchanged)

- Copy, fonts (Inter, Space Grotesk, JetBrains Mono), colours and the shared project row format do not change.
- Transform and opacity only (plus `stroke-dashoffset`, and colour/border-colour for state). No layout animation,
  no clip-path, filter or shadow animation.
- Body copy never animates. Lines, nodes, markers and interactive elements may.
- Scroll-linked effects are CSS scroll-driven animations inside `@supports (animation-timeline: view())`
  and `@media (prefers-reduced-motion: no-preference)`. Unsupported browsers and reduced motion get the
  static design, fully visible. No new JS scroll listeners; no new runtime dependencies.
- Signal green is rationed: no more than three green things lit on one phone screen at rest.
- Headings stay static (Akshay rejected heading rises: they clipped).
- **Desktop (lg and up) must not change.** Every new rule is scoped to `max-width: 63.999rem` (below `lg`)
  or `(hover: none)`. Screenshot-diff desktop at 1440 and 2560 before and after.
- Works at 320px. Touch targets stay at least 44px.

## M1. The spine on phones and tablets

The gutter trace runs below `lg` too, in the container's side padding.

- Container side padding below `sm` goes from 20px to 24px (`px-6 sm:px-8 lg:px-12`). This gives the
  rail room. All pages use `Container`, so everything moves together; check the hero and header still align.
- Introduce one CSS custom property for the rail position so the line and the nodes can't drift apart:
  `--spine-gap` = distance from the container's content edge to the rail line. Below `sm`: 13px
  (line at 11px from the viewport edge). `sm` to `lg`: 17px. `lg` and up: 1.5rem (today's value).
  Put it on `:root` with media queries in `globals.css`.
- `page.tsx`: the gutter wrapper drops `hidden lg:block`. The hairline, `.spine`, the terminal node and its
  inner square all position from `--spine-gap` instead of hard-coded `left-6` / `1.5rem`. At lg the computed
  positions must be identical to today's (verify with getBoundingClientRect at 1440, not by eye).
- `Section`'s `nodePosition` drops `hidden lg:block` and computes its `left` from `--spine-gap`.
  On phones the node sits on the rail beside the h2. Vertical position: centre the 8px node on the h2's
  first line at every breakpoint (h2 is `text-2xl`, 33px, line-height 1.15).
- `.gutter-page` bottom padding: today only at lg. Below lg, make sure the terminal node lands below
  Contact's last element and above the footer, never on top of a button. Verify at 375x667 and 430x932.
- Spine fill/head and node lighting reuse the existing scroll-driven rules; just remove the lg gating.

## M2. Reading progress in the header (below md)

The desktop nav underlines the current section. Phones have only the name and the menu button, and there's no
room for a section label next to them at 375px without truncating it ("Experie…" read as a bug, so it was cut).

- A 1px line on the sticky header's bottom edge, in the spine-fill colour, scales from 0 to the full width as the
  home page scrolls (`animation-timeline: scroll(root block)`). It's the same signal as the spine, travelling
  sideways. Home page only, hidden while the menu is open, `md:hidden`. Unsupported or reduced motion: not shown.

## M3. Hairlines draw in (below lg)

Every hairline row separator on the home page (About beats, education row, project rows, Other builds, record
lists, skill groups, the Work list's closing rule) draws from left to right as it scrolls into view.

- One reusable class, `.rule-draw`, used instead of `border-t border-line` on those elements below lg. Implement
  as a `::before` 1px line in `line` colour, `transform-origin: left`, keyframes `scaleX(0) -> scaleX(1)`,
  `animation-timeline: view()`, `animation-range: entry 10% entry 90%` (tune so it completes before the row's
  text reaches the middle of the screen). At lg and up, and when unsupported or reduced motion, `.rule-draw` is a
  plain static 1px top border, pixel-identical to today's `border-t border-line`.
- Must keep elements' box sizes identical (no added border height that shifts layout between states).
- `RecordTable`'s stacked list uses `last:border-b`; handle the bottom rule too (a second pseudo-element or keep the
  static border for the bottom one).

## M4. The signal reads down the page (below lg)

The desktop's sticky titles and lit nodes give a sense of position. On phones, a "reading line" sits 40vh above the bottom
of the viewport, 60% down (the same line the spine uses), and markers that cross it acknowledge the signal:

- Experience bullet squares (`size-[6px] border border-muted/70`): as each crosses the reading line, its border
  goes to `signal` and back (transient: lit inside a band of about 12vh around the line, muted outside).
  Scroll-scrubbed via `animation-timeline: view()` with a band range; keyframes on `border-color` only.
  This keeps at most one or two green markers on screen.
- Project rows (`ProjectRow`) on `(hover: none)`: the row's existing `TraceLine` draws under it while the row
  crosses the reading line, and the arrow takes the hover state (translate-x 4px, signal colour). Transient, same band
  approach. On hover-capable devices nothing changes.
- The FinPilot pipeline chips already animate on InView; keep them. Make sure the `amount={0.6}` threshold still
  triggers on a 375px-wide phone where the list wraps to several lines.

## M5. Touch feedback

Phones have no hover, so interactive things need a press state.

- Global: `-webkit-tap-highlight-color: transparent` on links and buttons (the focus ring and press states replace it).
- `.trace-host:active .trace-line` draws the line instantly-ish (duration `--dur-press`) on `(hover: none)`.
- ProjectRow, Other builds links, the email link: pressed state also brightens text to `text` / `signal` as on hover.
- Buttons keep `active:translate-y-px`; add nothing bouncy.

## M6. Rhythm on phones

Large empty gaps between sections read as dead air once nothing moves. With the spine running through them they
become part of the board, but also check: section `py-20` stacked (160px between content blocks) can drop to
`py-16` below sm for `default` tone, `peak` to `py-20`, `compact` stays. Desktop values unchanged.

## Verification (required before PR)

- Playwright screenshots at 375x667, 390x844, 430x932 (isMobile, hasTouch), full page and mid-scroll viewport
  shots of each section, with motion and with `reducedMotion: 'reduce'`.
- 768 (tablet) and 1440, 2560 desktop: compare to `main` screenshots; desktop must be unchanged.
- DPR 1.25 and 1.5 at 1440: rail, nodes and terminal node aligned (no half-pixel drift between line and node).
- No horizontal overflow at 320 (`document.documentElement.scrollWidth === 320`).
- `npm run lint` and `npx tsc --noEmit` and `npm run build` pass.
- Case study and resume pages also use `Container`: check they still look right at 390 with the 24px padding.
