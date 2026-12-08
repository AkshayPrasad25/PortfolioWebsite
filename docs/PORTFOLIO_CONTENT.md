# Portfolio content

What the site says about Akshay, where it lives, and what is still open. The
TypeScript files in `src/content/` are the single source of truth. This file
summarises them so a reviewer can check facts without reading code. If the two
ever disagree, `src/content/` wins and this file should be fixed.

Do not add a fact to the site that isn't confirmed by Akshay. Do not describe
him as an AI engineer, and never call FinPilot "multi-agent". No phone number
appears anywhere on the site.

## Identity (`src/content/site.ts`)

- Name: Akshay Prasad
- Role: Software Application Developer at Intel (team: Intel Foundry)
- Location: Bengaluru, India
- Email: public, via the contact section's mailto link
- LinkedIn and GitHub: linked from the header, footer and JSON-LD `sameAs`
- Headline: "I turn ideas into real, working products."
- Positioning: builds software end to end, from cloud infrastructure and
  backend services to the screen people use; exploring what intelligent
  systems can add
- Education: B.E. Computer Science Engineering, BNM Institute of Technology,
  Bengaluru, 2024, CGPA 8.4 / 10
- Resume: PDF served from `public/resume/akshay-prasad-resume.pdf`, shown at
  `/resume`

## Experience (`src/content/experience.ts`)

Intel Corporation, Intel Foundry. Software Application Developer, July 2024 to
present. Builds and migrates the applications factory-floor automation runs on.

- Migration: legacy .NET WCF/WPF monolith to .NET Core microservices with an
  Angular UI on Kubernetes (HPA, load balancers, monitoring); legacy adapter to
  new MES adapter in production with 30+ MES API integrations; 10+ REST APIs in
  the middle-tier migration layer; move to new, more secure cloud
  infrastructure.
- Delivery and security: CI/CD with GitHub Actions, Docker and Helm for 10+
  microservices; owns the HashiCorp Vault integration (replaced hardcoded
  credentials across 3 applications); a GitHub Copilot skill that generates
  Helm files and Vault secrets per factory scenario.
- Testing: built and owns the unified TestSuite (team default); a testing
  adapter used by multiple teams.
- Also co-owns three other mission-critical foundry applications (backend only,
  no front ends).

Wording is public-safe: no internal system names beyond "MES", no cloud
provider, no architecture detail.

## Projects (`src/content/projects.ts`)

Case studies at `/work/<slug>`:

| Slug | Project | Kind | Status |
| --- | --- | --- | --- |
| `finpilot` | FinPilot: shows where your salary went, from your own bank statements | Independent | In development, not deployed |
| `aquaai` | AquaAI: waters and feeds plants based on what a camera sees | Team project | Hackathon build |
| `autorasp` | AutoRasp: backs up a server's critical files when a fire sensor trips | Hackathon, team of 2 | Hackathon build; grand prize at Aventus, DSCE (June 2023) |
| `daily-tracker` | Daily Tracker: daily targets, check-offs and streaks | Independent | Built and installed on Android and iPhone |

FinPilot facts that must stay as written: rule-based finance engine in
TypeScript with integer paise; exactly one confidence-gated LLM step (fixed
category list, confidence 0.80 or more, masked descriptions, off by default);
PostgreSQL 16 row-level security; about 2,600 automated tests in CI. It was
*built* with a team of Claude Code agents with Akshay as product owner and
engineering lead; the product itself is not agent-based. The repository is
private. A browser demo runs on synthetic data.

Other builds: Arka Estates (real-estate showcase site, live link) and a resume
screener ("a small experiment", no link).

## Recognition (`src/content/recognition.ts`)

- Intel awards (confirmed by Akshay), shown as a group like the hackathons: Fearless
  Innovation x2 (MES API integrations and OAuth modernisation), Quality x1 (code
  quality, standards and security to Intel Foundry standards), Results Driven x1
  (cloud infrastructure migration of an entire application).
- Hackathons: Aventus, DSCE, Jun 2023, grand prize (AutoRasp; 24-hour
  national, 50+ teams). Hack OverFlow, RNSIT, May 2023, 1st place web
  development (Howlr; 20+ teams). Sentinel Hack 4.0, KSIT, May 2023,
  runners-up (Piducky; 40+ teams). IEEE Hackathon 5.0, IEEE BNMIT, Oct 2021,
  3rd place (Hi,Mind).

## Skills (`src/content/skills.ts`)

Grouped by domain, no proficiency levels. Cloud and DevOps, Backend, Frontend,
Engineering practice, AI and emerging tech (framed as "an area I'm exploring
through my own projects"), Hardware and IoT. Nginx and Python / FastAPI are
marked "familiar". The same list feeds `knowsAbout` in the Person JSON-LD.

## SEO surface (derived, no new facts)

- Root metadata and Open Graph/Twitter cards: `src/app/layout.tsx`,
  strings in `src/lib/seo.ts`
- OG images: `src/app/opengraph-image.tsx`, `src/app/work/[slug]/opengraph-image.tsx`
  (frame in `src/lib/og.tsx`, bundled OFL fonts in `src/assets/fonts/`)
- JSON-LD: `src/components/seo/person-jsonld.tsx` (home),
  `src/components/seo/project-jsonld.tsx` (case studies)
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `icon.svg`, `apple-icon`

## Missing or to confirm

- [ ] **No domain yet.** Set `NEXT_PUBLIC_SITE_URL` (e.g. in Vercel project
      env) once one exists. Until then canonical URLs, the sitemap, robots and
      OG image URLs all point at `http://localhost:3000`, which is wrong for any
      deployed preview that gets shared or crawled.
- [ ] **No FinPilot screenshots.** The case study redraws the system diagram
      instead. Add real screenshots if Akshay wants them.
- [ ] **AutoRasp repo intentionally not linked.** The team repo's README
      describes a different build from the one on the site.
- [ ] **Resume PDF contains his phone number.** The site shows no phone number
      anywhere else. Replace the PDF with a version without it, or confirm he's
      fine with it being public.
- [ ] **FinPilot demo link is a claude.ai artifact.** Check it opens for a
      logged-out visitor in a private window before launch.
- [ ] **Resume screener** has no description beyond "a small experiment" and no
      link. Add a line and a link, or drop it.
- [ ] **LinkedIn and GitHub URLs** to be verified as the right, public profiles
      before launch.
- [ ] **Profile photo:** none on the site. The Person JSON-LD has no `image`;
      add one if he provides a photo.
- [ ] **X / Twitter handle:** none given, so no `twitter:creator` tag.
