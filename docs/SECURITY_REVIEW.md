# Security review

Branch: `feat/portfolio-v1`. Reviewed: 2026-12-07. Reviewer: security agent.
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
  attributes (framer-motion initial states such as `opacity:0.001` / `transform:scaleY(0)`, the hero
  mask, `system-flow.tsx` layout) and `next/font` inlines `@font-face`. Framer-motion's runtime
  updates go through the CSSOM (`element.style`), which CSP does not restrict.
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
