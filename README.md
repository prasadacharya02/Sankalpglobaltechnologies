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
| `RESEND_API_KEY` | optional | Enables email delivery for the contact form via [Resend](https://resend.com). |
| `CONTACT_TO_EMAIL` | optional | Inbox that receives enquiries (defaults to the brand email). |
| `CONTACT_FROM_EMAIL` | optional | Verified sender for outgoing mail. |

Without a Resend key the `/api/contact` route still validates the submission and writes it to
`.data/contact-submissions.jsonl` (git-ignored), so nothing is lost locally.

---

## Project structure

```
app/
  layout.tsx              Fonts, metadata, JSON-LD, providers, nav + footer shell
  page.tsx                Home — composes all sections (server component)
  work/page.tsx           All projects + category filters
  work/[slug]/page.tsx    Case study pages (statically generated per project)
  api/contact/route.ts    Contact endpoint: validation, rate limit, email/persistence
  opengraph-image.tsx     Generated 1200×630 OG image
  sitemap.ts, robots.ts   SEO routes
  globals.css             Design system: tokens, utilities, motion primitives

components/
  hero/                   Framed cinematic hero: live meta row, mirrored display type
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
```

---

## Design language

The page is graded like a film still: warm near-black (`ink`), bone type, champagne accents, and a
single electric-green signal (`flare`) reserved for live status and focus rings. One neutral
grotesque — Instrument Sans, variable weight plus true italic — carries everything from 10 px
micro-caps to 9 rem display lines.

Layout follows a hairline system rather than boxes: the full-viewport `frame` utility, `meta`
micro-caps labels, numbered section indices (`01 — About`), spec-style stat rows and sharp,
unrounded imagery. Sections open with oversized mixed-weight type; body copy stays small and quiet
so contrast between scale does the work. Every palette token, utility and motion primitive lives in
`app/globals.css` under `@theme` / `@utility`.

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
* **CSS** — marquees, hover states, hero entrance (`.fade-up`) so the hero is visible before
  hydration and works without JavaScript.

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
3. With `RESEND_API_KEY` set, the enquiry is emailed (reply-to set to the sender). Otherwise it
   is appended to `.data/contact-submissions.jsonl`.
4. The UI shows a reference code and a success state; failures surface an actionable message
   with the direct email fallback.

---

## Performance & SEO

* Server components for all static content; client components only where motion or state is needed.
* `next/image` with AVIF/WebP, explicit `sizes`, lazy loading below the fold and priority only for
  above-the-fold art.
* Metadata, Open Graph, Twitter cards, canonical URLs, `sitemap.xml`, `robots.txt` and
  Organization JSON-LD.
* GSAP contexts and ScrollTriggers are reverted on unmount; listeners are torn down; hover and
  pointer effects are gated behind `(pointer: fine)`.
