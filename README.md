# Sankalp Global Technologies

> **From Idea to Impact.** — A premium, motion-led website for Sankalp Global Technologies, a digital technology and creative solutions studio.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Framer Motion, Lenis and Lucide.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npm run typecheck
```

Requires Node 20+.

### Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical URL used by metadata, sitemap and robots. |
| `GOOGLE_SHEET_WEBHOOK_URL` | recommended | Google Apps Script web app that appends each enquiry to a sheet. Free — see [`docs/google-sheets.md`](docs/google-sheets.md). |
| `GOOGLE_SHEET_WEBHOOK_SECRET` | recommended | Shared secret the Apps Script checks, so the public URL cannot be spammed. |
| `RESEND_API_KEY` | optional | Email delivery for the contact form via [Resend](https://resend.com); used if the sheet is unreachable. |
| `CONTACT_TO_EMAIL` | optional | Inbox that receives enquiries (defaults to the brand email). |
| `CONTACT_FROM_EMAIL` | optional | Verified sender for outgoing mail. |

Delivery is tried in order: **Google Sheet → Resend email → local file**. The local fallback writes
`.data/contact-submissions.jsonl` (git-ignored) and is only durable on a host with a persistent disk
— set the sheet variables for serverless hosting.

---

## Project structure

```
app/
  layout.tsx              Fonts, metadata, JSON-LD, providers, nav + footer shell
  page.tsx                Home — composes all sections (server component)
  work/page.tsx           All projects + category filters
  work/[slug]/page.tsx    Case study pages (statically generated per project)
  api/contact/route.ts    Contact endpoint: validation, rate limit, sheet/email/file delivery
  opengraph-image.tsx     Generated 1200×630 OG image
  sitemap.ts, robots.ts   SEO routes
  globals.css             Design system: tokens, utilities, motion primitives

components/
  hero/                   Framed cinematic hero: curtain lift, live clock, mirrored display type
  sections/               About, Services, ImageBreak, WhyUs, DetailStrip, AccentRibbon,
                          Work, Process, Contact, CtaBand
  work/                   Portfolio grid + project card
  contact/                Accessible form + field primitives
  layout/                 Navbar, mobile menu, footer, cursor, scroll progress
  ui/                     Button, Magnetic, RevealText, LineReveal, Marquee,
                          ParallaxImage, AnimatedCounter, CircularBadge, Icons

lib/
  site.ts                 Brand info, navigation, socials
  services.ts             Service catalogue
  projects.ts             Case studies (replace with real work)
  content.ts              Process, values, differentiators
  contact-schema.ts       Zod schema shared by client + server
  hooks/                  Lenis provider, reduced motion, media queries
  gsap.ts                 Single GSAP plugin registration point

docs/
  google-sheets.md        Free contact-form → Google Sheet setup (Apps Script webhook)
```

---

## Design language

Dark, high-contrast and editorial. The canvas is near-black (`ink`), type is off-white (`bone`) and
electric lime (`lime`, `#c9ff3d`) is the one accent — used for signal, focus, progress and the single
full-bleed ribbon, never as decoration. One neutral grotesque, Instrument Sans (variable + true
italic), carries everything from 10 px micro-caps to 9 rem display lines.

The layout language is borrowed from high-end editorial sites rather than SaaS templates: a
full-viewport hairline `frame`, `meta` micro-caps, numbered section indices (`01 — About`), sharp
unrounded imagery and spec-style stat rows. Sections open with oversized mixed-weight type while
body copy stays small and quiet, so scale does the talking. Identity, poster/campaign design, web,
UI/UX and app work are treated as one continuous craft story.

---

## Motion architecture

* **Lenis** drives smooth scrolling and is wired into `gsap.ticker` with `ScrollTrigger.update`
  on every frame. Destroyed and rebuilt cleanly on unmount / reduced-motion change.
* **GSAP ScrollTrigger**
  * `Services` — pinned horizontal rail, scrubbed by scroll, progress + counter readouts.
  * `Process` — scroll-filled timeline rail with per-phase active states.
  * `ParallaxImage` — reusable scroll-linked parallax around `next/image`.
  * `RevealText` — masked word-by-word reveals (rendered on the server, animated on the client).
  * `LineReveal` — SplitText line reveals with `autoSplit` + `mask`.
  * `CircularBadge` — scroll-scrubbed rotation.
  * `AnimatedCounter` — counts up once in view.
* **Framer Motion** — mobile menu choreography, page transitions, portfolio filter fades,
  form success state.
* **CSS** — marquees, hover states and the hero curtain (`.hero-veil`) so the opening works before
  hydration and without JavaScript.
* **Image reveals** — `ParallaxImage` wipes its frame open (`clip-path`) the first time it enters the
  viewport, on top of its parallax drift.

### Reduced motion & accessibility

* `prefers-reduced-motion` disables Lenis, pins, parallax and scrubbed timelines; content is
  rendered in its final state.
* Native cursor, keyboard focus rings, skip link, ARIA labelling, labelled form fields with
  inline validation messages and a `role="status"` success panel.
* Every page is server-rendered; headings, copy and links exist without JavaScript
  (`noscript` rules unhide animated elements).

---

## Customising content

| What | Where |
| --- | --- |
| Brand name, tagline, email, Instagram, location | `lib/site.ts` |
| Services (title, copy, tags, icon) | `lib/services.ts` |
| Projects / case studies | `lib/projects.ts` — each entry powers a card and a `/work/[slug]` page |
| Vision, mission, values, process, differentiators | `lib/content.ts` |
| Colours, fonts, type scale | `app/globals.css` (`@theme`) |
| Project imagery | `public/images/*.jpg` |

Projects are flagged with `isConcept: true` and labelled “Concept” in the UI. Replace them with
real case studies (and set the flag to `false`) when ready. `generateStaticParams` rebuilds the
detail pages automatically.

### Contact form flow

1. Client validates with the shared Zod schema and focuses the first invalid field.
2. `POST /api/contact` re-validates server-side, applies an in-memory rate limit (5 requests /
   10 minutes / IP) and silently accepts honeypot hits.
3. The enquiry is delivered to the first available channel: the **Google Sheet** webhook
   (`GOOGLE_SHEET_WEBHOOK_URL`, free Apps Script — see `docs/google-sheets.md`), then Resend email
   (reply-to set to the sender), then `.data/contact-submissions.jsonl` as a last resort. The
   route logs which channel handled it.
4. The UI shows a reference code and a success state; failures surface an actionable message
   with the direct email fallback.

> There is no SQL database in this project. Leads live in the Google Sheet (or your inbox), which
> is deliberate for a studio site — see the setup guide before deploying to serverless hosting,
> where the file fallback cannot persist.

---

## Performance & SEO

* Server components for all static content; client components only where motion or state is needed.
* `next/image` with AVIF/WebP, explicit `sizes`, lazy loading below the fold and priority only for
  above-the-fold art.
* Metadata, Open Graph, Twitter cards, canonical URLs, `sitemap.xml`, `robots.txt` and
  Organization JSON-LD.
* GSAP contexts and ScrollTriggers are reverted on unmount; listeners are torn down; hover and
  pointer effects are gated behind `(pointer: fine)`.
