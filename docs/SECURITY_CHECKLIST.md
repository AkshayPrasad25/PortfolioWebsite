# Pre-deploy security checklist (Vercel)

Run through this before the first production deploy and before any release that touches
`next.config.ts`, dependencies, `public/` or outbound links. Background: [SECURITY_REVIEW.md](./SECURITY_REVIEW.md).

## Accounts (once)

- [ ] 2FA (authenticator app or passkey, not SMS) on GitHub, Vercel and the domain registrar.
- [ ] GitHub: branch protection on the production branch (no force-push, PR required).
- [ ] GitHub: Dependabot alerts and secret scanning enabled for the repo.
- [ ] Vercel: only Akshay on the team; Git integration limited to this one repo.
- [ ] Vercel: Deployment Protection ("Vercel Authentication") on for Preview deployments, so
      unfinished branches aren't public.
- [ ] Decide on the legacy branch history containing the phone number (SECURITY_REVIEW F-02).

## Project settings on Vercel

- [ ] Framework preset Next.js; install command `npm ci` (uses the committed lockfile).
- [ ] `NEXT_PUBLIC_SITE_URL` set for Production to the final `https://` origin (no trailing slash).
      Without it canonical/OG/sitemap point at `http://localhost:3000` (F-06).
- [ ] No other environment variables. Nothing secret belongs in a `NEXT_PUBLIC_*` variable.
- [ ] Custom domain: HTTPS only (Vercel default), apex and `www` both resolve, one redirects to the other.
- [ ] If DNS is moved to a new registrar: CAA record allowing only Vercel's CA(s) (optional).

## Code and content

- [ ] `npm audit --omit=dev` and `npm audit` report 0 vulnerabilities (or each is triaged).
- [ ] Review `package-lock.json` diff for unexpected new packages.
- [ ] `public/` contains only intended files (today: `resume/akshay-prasad-resume.pdf`).
- [ ] No `.env*`, `.vercel`, `*.pem` committed (`git ls-files | grep -iE '\.env|\.pem|\.vercel'` is empty).
- [ ] No phone number on any page: `grep -rnE '\+?91[ -]?[6-9][0-9]{9}' src` is empty.
- [ ] Every `target="_blank"` has `rel="noopener noreferrer"`.
- [ ] Any new third-party script, font, image host, embed or analytics: add its origin to the CSP in
      `next.config.ts` deliberately and note it in SECURITY_REVIEW.md. Don't widen to `https:` or `*`.
- [ ] Resume PDF replaced? Re-check it: `pdfinfo` shows `JavaScript: no`, no forms/attachments;
      decide again about the phone number (F-01).
- [ ] Outbound links still point where expected: FinPilot demo, AquaAI team repo,
      Arka Estates, LinkedIn, GitHub (F-05).
- [ ] FinPilot demo still synthetic-data only, demo password unique (F-04).
- [ ] `productionBrowserSourceMaps` is still `false`; `poweredByHeader` still `false`.

## After `next build` (local `next start` or a Vercel preview)

Replace `$BASE` with `http://localhost:3000` (local) or the preview/production URL.

```bash
BASE=http://localhost:3000

# 1. Security headers on HTML routes (expect CSP with frame-ancestors 'none', XFO DENY,
#    nosniff, Referrer-Policy, Permissions-Policy, COOP, HSTS; and NO X-Powered-By)
for p in / /resume /work/finpilot; do
  echo "== $p"; curl -sSI "$BASE$p" | grep -iE '^(content-security-policy|x-frame-options|x-content-type-options|referrer-policy|permissions-policy|cross-origin-opener-policy|strict-transport-security|x-powered-by):'
done

# 2. The PDF is frameable by its own origin only (expect frame-ancestors 'self', XFO SAMEORIGIN, application/pdf)
curl -sSI "$BASE/resume/akshay-prasad-resume.pdf" | grep -iE '^(content-type|content-security-policy|x-frame-options|x-content-type-options):'

# 3. Static assets carry the headers too, and no source maps are served (expect 404)
curl -sSI "$BASE/_next/static/chunks/$(curl -s "$BASE/" | grep -oE '/_next/static/chunks/[^"]+\.js' | head -1 | xargs basename)" | grep -iE '^(x-content-type-options|content-security-policy):'
curl -s -o /dev/null -w '%{http_code}\n' "$BASE$(curl -s "$BASE/" | grep -oE '/_next/static/chunks/[^"]+\.js' | head -1).map"

# 4. Prerendering still works (expect x-nextjs-prerender: 1 / cache HIT on repeat; on Vercel: x-vercel-cache)
curl -sSI "$BASE/" | grep -iE '^(x-nextjs-prerender|x-nextjs-cache|x-vercel-cache):'

# 5. No third-party origins in the HTML (expect only the five outbound <a href> links)
curl -s "$BASE/" | grep -oE '(src|href)="https?://[^"]+' | sort -u
```

Then in a browser (Chrome and Firefox, ideally Safari):

- [ ] DevTools console on `/`, `/resume`, `/work/finpilot`, `/work/<unknown>`: **no CSP violation messages**, including during scroll, a client navigation and the demo-login copy button.
- [ ] Hero animation and fonts render; client-side navigation between pages works.
- [ ] `/resume` on a desktop width shows the embedded PDF (not the fallback box).
- [ ] "Open PDF in a new tab" and "Download resume" work.
- [ ] OG image URLs (`/opengraph-image`, `/work/<slug>/opengraph-image`) return `image/png`.
- [ ] Optional: run the URL through securityheaders.com and Mozilla Observatory (expect A; the CSP
      `'unsafe-inline'` is a known, documented deduction).

## After go-live

- [ ] Recheck outbound links and `npm audit` every few months or on each release.
- [ ] Once the custom domain is final and every subdomain is HTTPS: consider adding `preload` to HSTS
      and submitting to hstspreload.org (hard to undo).
