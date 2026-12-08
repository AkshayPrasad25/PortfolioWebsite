# Security review

Branch: `feat/portfolio-v1`. Reviewed: 2026-12-07, motion pass re-reviewed 2026-12-08. Reviewer: security agent.
Companion docs: [THREAT_MODEL.md](./THREAT_MODEL.md), [SECURITY_CHECKLIST.md](./SECURITY_CHECKLIST.md).

Status key: **fixed** (changed in this review), **accepted** (risk understood, no change),
**owner decision** (Akshay's call), **open** (fix suggested to another file's owner).

## Summary

| ID | Severity | Finding | Status |
| --- | --- | --- | --- |
| F-01 | Medium | Phone number in the public resume PDF | owner decision |
| F-02 | Low | Phone number in the public legacy branch history (`origin/master`) | owner decision |
| F-03 | Medium | No security headers (clickjacking, sniffing, no CSP, `X-Powered-By`) | fixed |
| F-04 | Low | FinPilot demo credentials displayed on the page | accepted (with conditions) |
| F-05 | Low | Outbound links to origins outside Akshay's control | accepted |
| F-06 | Low | `site.url` falls back to `http://localhost:3000` when the env var is missing | open |
| F-07 | Info | Unknown `/work/<slug>` first request streams `200` (with `noindex`), then cached `404` | accepted |
| F-08 | Info | `ButtonAnchor` lets a caller's `rel` override the safe default | open (hardening) |
| F-09 | Info | Email address is public (mailto, JSON-LD) | accepted |
| F-10 | Info | Resume PDF may be indexed by search engines | owner decision |
| F-11 | Low | Unknown slugs: one cached 404 page, one `"use cache"` entry and one rendered OG PNG per junk URL | accepted (hardening open) |

Clean checks (no finding): `target="_blank"` usage, `dangerouslySetInnerHTML`, secrets, `http://` links,
external scripts, source maps, stray public files, PDF active content, open redirects, dependency
vulnerabilities, font loading.

## Findings

### F-01 Phone number in the resume PDF (Medium, owner decision)

`public/resume/akshay-prasad-resume.pdf` line 2 contains a mobile number (+91 72xx xxx634) next to the
email. The site pages correctly never show it, but the PDF is linked from the header, hero, contact
section and `/resume`, so it's one click away for anyone, including scrapers that harvest numbers for
spam calls, WhatsApp scams and SIM-swap pretexting.

This is Akshay's document and his decision. Options:
1. Keep it (common on resumes; recruiters do call).
2. Serve a "web" version without the phone and send the full one directly to recruiters.
3. Keep the phone but add `X-Robots-Tag: noindex` on the PDF so it isn't in search results (F-10).

The PDF was not modified.

### F-02 Phone number in the legacy branch's git history (Low, owner decision)

`origin/master` (the old site, commit `29af262`) has the same number in
`portfolio/src/components/Footer.js`. If the GitHub repository is public, the number is already
public through it regardless of what the new site does. Removing it needs a history rewrite of
`master` (or deleting/privatising the legacy branch) and a force-push: Akshay's call, and nothing was
pushed or rewritten in this review.

### F-03 Missing security headers (Medium, fixed)

Before: the running build sent `X-Powered-By: Next.js` and no CSP, framing protection, `nosniff`,
referrer, permissions, COOP or HSTS headers.

Fix in `next.config.ts`:
- `headers()` sends on every path (`/(.*)`): CSP (below), `X-Frame-Options: DENY`,
  `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `Permissions-Policy` (accelerometer, browsing-topics, camera, display-capture, geolocation, gyroscope,
  hid, magnetometer, microphone, payment, serial, usb all `()`), `Cross-Origin-Opener-Policy: same-origin`,
  `Strict-Transport-Security: max-age=63072000; includeSubDomains`.
- `/resume/:file*.pdf` overrides two of them so `/resume` can embed the PDF:
  `Content-Security-Policy: frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN`
  (Next applies the last matching value for a key).
- `poweredByHeader: false`; `productionBrowserSourceMaps: false` pinned explicitly.
- Kept `cacheComponents`, `partialPrefetching` and the Turbopack CSS rule unchanged.
- No `vercel.json`: Vercel applies `next.config` headers itself, and one source of truth is safer.

Production CSP:

```
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'self'; frame-src 'self';
media-src 'self'; worker-src 'self' blob:; manifest-src 'self'; base-uri 'self'; form-action 'self';
frame-ancestors 'none'
```

In `next dev` only, `'unsafe-eval'` is added to `script-src` (React's dev error overlay) and
`ws: wss:` to `connect-src` (HMR).

#### CSP rationale

- **Nonces rejected.** A nonce must be unique per request, which forces dynamic rendering. The Next 16
  CSP guide says nonce CSP is incompatible with the prerendered shell (Cache Components / PPR) and
  disables static optimisation and CDN caching. For a static portfolio that trade is wrong.
- **Hashes rejected.** Each page carries ~30 inline `<script>` tags with the RSC flight payload
  (`self.__next_f.push(...)`, emitted by `use-flight-response.js`). Their contents include the page
  content, so the hashes change with every copy edit and every build. `headers()` is evaluated when the
  config loads, before the build output exists, so the hashes cannot be computed there; it would need
  a fragile post-build step that rewrites per-route headers.
- **Experimental SRI (`experimental.sri`) rejected.** It adds `integrity` to external chunk scripts
  only; the inline flight scripts remain, so `'unsafe-inline'` would still be needed. And it's
  experimental.
- **Why `'unsafe-inline'` is acceptable here.** XSS needs an injection point, and there isn't one: no
  user input, no query/fragment rendering, no `dangerouslySetInnerHTML` except JSON-LD built from
  repo constants with `<` escaped (`src/lib/seo.ts` `jsonLdString`), React escapes everything else.
  Even with `'unsafe-inline'` the CSP still blocks every third-party script/style/font/image/connect
  origin, `<base>` hijacking, form posting elsewhere and framing.
- **Styles.** `'unsafe-inline'` is required for `style-src`: React server-renders `style=""`
  attributes. Since the motion pass (framer-motion removed, 2026-12-08) these are CSS custom
  properties that drive the CSS-only motion (`--delay`, `--node-delay`, `--ack`, `--i`, ...), the
  hero and system-flow grid masks, `view-timeline` on section headings and `view-transition-name` on
  the header: 49 attributes on `/`, 31 on `/work/finpilot`, 7 on `/resume`. All values are repo
  constants. Runtime writes from JS (`hero-grid.tsx`, the nav indicators) go through the CSSOM
  (`element.style`), which CSP does not restrict. No inline `<style>` elements are served.
- **`object-src 'self'` / `frame-src 'self'`** are needed for the `/resume` `<object>` PDF embed.
  `'none'` would be stricter but would break the embed.
- **`upgrade-insecure-requests` omitted.** Every subresource is same-origin and relative, `default-src
  'self'` already refuses `http://` third-party loads, and Vercel serves HTTPS with HSTS. The directive
  breaks local `next start` over `http://localhost` in some browsers (Safari) for no real gain.
- **PDF response CSP is minimal** (`frame-ancestors 'self'` only). Browser PDF viewers (Chrome's
  built-in viewer, Firefox pdf.js) run in their own context and a page-style `default-src` on the PDF
  response risks breaking them in some versions. The PDF has no active content (F-01 check).
- **No `Cross-Origin-Resource-Policy` / COEP.** CORP `same-origin` could stop in-browser previewers from
  loading the OG image; COEP isn't needed (no `SharedArrayBuffer`).
- **HSTS without `preload`.** There's no custom domain yet; preload list submission is hard to undo.
  Revisit once the domain is final (all subdomains must be HTTPS first).

### F-04 FinPilot demo credentials shown on the page (Low, accepted with conditions)

`src/content/projects.ts:149-152` and `src/app/work/[slug]/page.tsx:186-195` publish a login and
password for the FinPilot demo (`https://claude.ai/artifact/...`). The page says it runs in the
browser on synthetic data. Publishing a demo login is normal and lowers friction for recruiters.

Accepted as long as all of these stay true; re-review if any changes:
- The demo is client-side or an isolated demo tenant with synthetic data only.
- The password is not used for any other account (including Akshay's own FinPilot or email).
- If FinPilot is ever hosted with a real backend, the demo account is read-only or reset on a schedule,
  cannot upload real statements, and cannot send email/notifications (abuse vector).

### F-05 Outbound links to origins outside Akshay's control (Low, accepted)

- `https://claude.ai/artifact/FestDiS66ZsiY4cTThJCsC` (FinPilot demo): content controlled by
  Akshay's claude.ai account, but if the artifact is deleted or changed the portfolio's main CTA
  breaks or points at something unexpected.
- `https://github.com/Cr4zySh4rk/AquaAI` (team repo, labelled "Team repo"): another person's
  account. If it's renamed or deleted, GitHub may let someone else claim the name.
- `https://arka-estates-showcase.vercel.app/`: if the Vercel project is deleted, the subdomain can be
  claimed by anyone.

All use `rel="noopener noreferrer"`. Mitigation: re-check these links before each release
(SECURITY_CHECKLIST).

### F-06 Canonical origin falls back to localhost (Low, open: SEO/lead)

`src/content/site.ts:27`: `url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"`. If the
variable isn't set on Vercel, canonical URLs, OG URLs, sitemap entries and JSON-LD `@id`s ship pointing
at `http://localhost:3000`. Not exploitable, but it's an integrity/SEO defect and an `http://` URL.
Suggested fix (owner of `site.ts`):

```ts
url:
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000"),
```

Either way, setting `NEXT_PUBLIC_SITE_URL` is on the deploy checklist.

### F-07 Unknown case-study slugs (Info, accepted)

With Cache Components, `dynamicParams = false` is not available. The first request to e.g.
`/work/anything` streams a `200` with the not-found UI and `<meta name="robots" content="noindex">`;
later requests return a cached `404` (verified against the current build). This is documented Next 16
behaviour. Impact: soft-404 in crawlers and a small render + cache entry per unique junk slug. A strict
404 would need a `proxy.ts` slug allow-list, which adds a request-time hop to every route; not worth it
for this site.

### F-08 `ButtonAnchor` rel can be overridden (Info, open: lead)

`src/components/ui/button.tsx:47-48` spreads `{...props}` after the computed
`target`/`rel`, so a caller passing `rel` (or `target="_blank"` on a relative link without `rel`)
replaces the safe default. All current callers are fine. Hardening: spread `props` first, then apply
`rel="noopener noreferrer"` whenever `target === "_blank"`:

```tsx
const newTab = external || props.target === "_blank";
<a {...props} href={href} className={...}
   {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
```

### F-09 Public email address (Info, accepted)

`akshayprasad510@gmail.com` is in the mailto link, JSON-LD and the PDF. That is the point of a contact
section; expect some spam. Gmail's filtering is the control.

### F-10 Resume PDF indexing (Info, owner decision)

Search engines will index the PDF (and its phone number) once it's linked. If Akshay wants the PDF
reachable but not searchable, add to the `/resume/:file*.pdf` rule in `next.config.ts`:
`{ key: "X-Robots-Tag", value: "noindex" }`. Coordinate with SEO: it removes the PDF from search
results, which may or may not be wanted.

## Checks performed

| Check | Result |
| --- | --- |
| `target="_blank"` without `rel` | None. `site-footer.tsx:18,23`, `work.tsx:80`, `resume/page.tsx:15` all have `noopener noreferrer`; `ButtonAnchor` adds it for http(s) |
| `dangerouslySetInnerHTML` | Only JSON-LD (`components/seo/person-jsonld.tsx:28`, `project-jsonld.tsx:29`), built from repo constants with `<` escaped |
| Phone numbers in `src/` | None |
| Secrets / keys / tokens (`src/`, all git history) | None. Only the intentional demo password (F-04) |
| `http://` URLs | Only the localhost fallback (F-06) |
| External scripts / styles / fonts | None. HTML references only `/_next/static/*`; no `fonts.googleapis`/`gstatic` anywhere in `.next/static` or the HTML (next/font self-hosts) |
| Source maps | `productionBrowserSourceMaps` off; no `sourceMappingURL` in `.next/static/chunks`; `*.js.map` returns 404. Server-side maps under `.next/server` are not served |
| `public/` contents | Only `resume/akshay-prasad-resume.pdf` |
| PDF active content | `pdfinfo`: JavaScript no, Form none, no embedded files; only URI actions (mailto, LinkedIn, GitHub) and a view-destination OpenAction. Author metadata "Akshay Prasad" only |
| Open redirect | `//evil.com`, `/\evil.com`, `//evil.com/` -> 308 to same-origin `/evil.com`; `/%2F%2Fevil.com` -> 404 |
| Path traversal / dotfiles | `/.git/config`, `/package.json`, `/_next/static/../../next.config.ts` -> 404 |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npm audit` | 0 vulnerabilities |
| `npx tsc --noEmit` | passes |
| `npx eslint next.config.ts` | passes |
| Headers config | Loaded through Next's own `loadConfig` + `loadCustomRoutes`: both rules validate; `poweredByHeader=false` |

### Note: case-study status codes (motion pass, B1)

`/work/[slug]` no longer awaits `params` at the top of the page (fixes the `instant-shell-url-data`
insight). The URL-dependent part streams inside Suspense, so an **unknown** slug now returns a 200
shell and then streams the not-found UI. Next adds `<meta name="robots" content="noindex">` for that
case, and `generateMetadata` also sets the title "Project not found" with `robots: { index: false }`.
Known slugs are prerendered via `generateStaticParams`. The copy buttons on the demo login use
`navigator.clipboard.writeText` only: no clipboard reads, no Permissions-Policy change.

## Motion pass review (2026-12-08)

Scope: everything in `git diff HEAD` plus untracked files after the motion and finish pass
(`docs/MOTION_AND_FINISH_PLAN.md`), against the `next start` build on port 3100.

**Result: no Critical, High or Medium findings. One Low (F-11), CSP unchanged, one comment fixed.**

### What was checked

| Check | Result |
| --- | --- |
| New HTML sinks (`innerHTML`, `dangerouslySetInnerHTML`, `insertAdjacentHTML`, `eval`, `new Function`, `document.write`) | None added. Only the two JSON-LD scripts from the first review |
| User input reaching the DOM | None. No `location`, `hash`, `searchParams`, storage, `postMessage` or cookie reads in `src/`. The only request input is the `[slug]` param, used for an exact-match lookup in `allCaseStudies` |
| Slug reflection | `/work/x<script>…` and `/work/"><svg onload=…>` checked: the slug appears only percent-encoded (og/twitter image URL, RSC payload). `generateMetadata` returns a fixed "Project not found" title for unknown slugs and never echoes the slug |
| `CopyButton` (`components/work/copy-button.tsx`) | `navigator.clipboard.writeText` of a repo constant on a user click only. No clipboard reads, no Permissions-Policy change needed (`clipboard-write` defaults to `self`). Timer cleared on unmount. Verified in Chrome: copies `demo@finpilot.dev` |
| Listeners / rAF | `hero-grid.tsx`: pointer listeners on the hero only, rAF loop stops itself once converged and is cancelled on cleanup, disabled for touch and reduced motion via `useSyncExternalStore(matchMedia)` (subscribe/unsubscribe paired). `in-view.tsx`: observer disconnected, `visibilitychange` removed. `site-header.tsx` and `case-nav.tsx`: scroll/resize/keydown/pointerdown/matchMedia/ResizeObserver/IntersectionObserver all removed in cleanup; scroll work is rAF-throttled. No leaks, no unbounded loops |
| `ViewTransition` / `transitionTypes` | Names are built from repo slugs (`case-title-${project.slug}`); transition types are constant arrays. No CSP impact (React drives the browser View Transitions API, no injected styles) |
| CSP in a real browser | Playwright + Chrome, 1440 and 390 widths, on `/`, `/resume`, `/work/finpilot`, `/work/aquaai`, `/work/nope` and a never-seen slug (200 streamed path), with scrolling, pointer movement, a client navigation `/` -> `/work/finpilot` -> back, and the copy button: **0 `securitypolicyviolation` events, 0 CSP console errors, 0 requests to other origins** |
| Headers (curl) | Full set present on `/`, `/resume`, `/work/finpilot`, `/work/nope` (404) and a fresh unknown slug (200); PDF keeps its `frame-ancestors 'self'` / `SAMEORIGIN` override |
| `style-src 'unsafe-inline'` after removing framer-motion | Still needed (see "CSP rationale", Styles). `next.config.ts` comment updated |
| `framer-motion` removal | Gone from `package.json`, `package-lock.json` and `src/` |
| `npm audit` / `npm audit --omit=dev` | 0 vulnerabilities / 0 vulnerabilities |
| `target="_blank"` | All 5 sites have `rel="noopener noreferrer"` (`ui/button.tsx:53`, `sections/work.tsx:105`, `layout/site-footer.tsx:20,26`, `resume/page.tsx:31`) |
| Phone number in `src/` | None (the resume PDF remains the known exception, F-01) |
| Secrets | None. Only the intentional FinPilot demo login (F-04), now also exposed through a copy button, which changes nothing about F-04 |
| New external origins | None. No URL added by the diff |
| `npx tsc --noEmit`, `npx eslint .` | pass |

### F-11 Unknown slugs fill bounded caches (Low, accepted, hardening open)

The motion pass moved the URL-dependent part of `/work/[slug]` into Suspense and added
`getCaseStudy(slug)` with `"use cache"` (`src/app/work/[slug]/case-study.tsx:19`). The cache key is
the raw slug from the URL, so arbitrary input does become a key. Assessment:

- **No cache poisoning.** The cached value is a pure function of the slug over repo constants, with no
  headers, cookies or other request data in scope. An attacker can only cache `null` for a junk slug,
  which is the correct answer for that slug anyway.
- **Growth is bounded.** The default `"use cache"` handler is an in-memory LRU sized by
  `cacheMaxMemorySize` (50 MB default) per instance; entries are lost on deploy and, on Vercel
  serverless, rarely survive between instances at all. Measured on `next start`: 4,000 unique junk
  slugs at ~37 req/s raised the server's RSS from 160 MB to 590 MB, with growth slowing to ~15 MB per
  800 slugs at the end and the first junk slug still answered from cache (404). This is the same
  per-slug page cache already accepted as F-07, plus a tiny `null` entry.
- **The costlier path predates this diff:** `src/app/work/[slug]/opengraph-image.tsx:16` renders the
  site OG PNG (~60 KB, a Satori render) for any unknown slug and returns 200.

Hardening for the file owners (not applied, both are one-liners, needs a rebuild to verify):
1. `case-study.tsx`, before `getCaseStudy`: reject unknown slugs so only known slugs become cache keys,
   e.g. `if (!allCaseStudies.some((p) => p.slug === slug)) notFound();`.
2. `opengraph-image.tsx:16`: `if (!project) notFound();` instead of rendering the site image.

### Changed in this pass

- `next.config.ts`: the CSP comment no longer cites framer-motion; it lists the real reasons
  `style-src 'unsafe-inline'` is still needed. The policy itself is unchanged.
- This section, the Styles bullet in "CSP rationale", and F-11 in the summary table.
