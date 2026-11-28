# Radical Clinic Staffing — website

Production-ready marketing site + admin console for **Radical Clinic Staffing**, a Life Sciences recruitment firm for biotech start-ups.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Zod · Drizzle ORM (PostgreSQL) · Resend · Cloudflare Turnstile**.

---

## Quick start

```bash
npm install
cp .env.example .env          # then fill in the values below
npx drizzle-kit push          # create the tables
npm run dev                   # http://localhost:3000
```

Production:

```bash
npm run build && npm start
```

---

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | Postgres connection string (`postgresql://user:pass@host:5432/db`). |
| `ADMIN_EMAIL` | recommended | Staff sign-in email for `/admin`. Defaults to `admin@radicalclinicstaffing.com`. |
| `ADMIN_PASSWORD` | recommended | Staff sign-in password. Defaults to `radical-molecule` — **change this**. |
| `AUTH_SECRET` | recommended | HMAC key used to sign the admin session cookie. |
| `RESEND_API_KEY` | optional | Enables transactional email through Resend. Without it, mail is logged and the submission is still stored. |
| `RESEND_FROM` | optional | Verified sender, e.g. `Radical <notifications@yourdomain.com>`. |
| `NOTIFY_EMAIL` | optional | Where team notifications are delivered. Defaults to `hello@radicalclinicstaffing.com`. |
| `TURNSTILE_SECRET_KEY` | optional | Server-side Turnstile verification. Skipped when unset. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | optional | Renders the Turnstile widget. Hidden when unset. |

Every optional integration degrades gracefully: forms keep working, submissions still persist, and the UI never shows a broken widget.

---

## Routes

| Route | What's there |
| --- | --- |
| `/` | Hero, problem hook, approach, animated stat band, services preview, DEI teaser, testimonials, booking form |
| `/about-us` | Our Story, why we exist, five Problem/Solution/Impact case studies, mission, contact band |
| `/clients` | Services (retained, contingent, toolkit, ATS coordination), end-to-end coordination, 5-step stepper, FAQ, CTA |
| `/candidates` | Candidate hero, five-stage support model, disciplines, registration form with CV upload |
| `/diversity-equity-and-inclusion` | Quality First. Bias Never., three stat cards, D/E/I definitions, Why This Matters, two 5-item tracks, DEI Journey timeline, commitment + CTA panels |
| `/contact-us` | Friendly hero, routing form, three contact cards, embedded map, Calendly embed |
| `/privacy-policy` | Full policy with sticky in-page nav |
| `/admin` | Password-protected console |
| `404` | Branded "Sample not found" page |
| `/sitemap.xml`, `/robots.txt` | Generated from `src/app/sitemap.ts` and `src/app/robots.ts` |

---

## Project structure

```
src/
├─ app/                       # routes, API handlers, sitemap, robots
│  ├─ api/
│  │  ├─ contact/             # contact form → DB + email + auto-reply
│  │  ├─ candidates/          # registrations → DB + email + auto-reply
│  │  ├─ newsletter/          # footer subscribe
│  │  ├─ health/              # platform healthcheck
│  │  └─ admin/               # login, logout, [collection] CRUD
│  ├─ admin/                  # console (server-gated)
│  └─ (marketing routes)
├─ components/                # Hero, StatCounter, ServiceCard, ProcessStepper,
│                             # CaseStudyCard, TestimonialCard, DEITimeline,
│                             # ContactForm (SubmissionForm), CTASection, Accordion…
├─ content/                   # ALL copy, typed. Nothing hard-coded in components.
│  ├─ siteConfig.ts           # single source of truth for contact details
│  ├─ home.ts about.ts services.ts candidates.ts dei.ts contact.ts admin.ts
│  ├─ seed.ts                 # stats / testimonials / case studies seed data
│  └─ types.ts
├─ db/                        # Drizzle client + schema
└─ lib/                       # validation (Zod), mail (Resend), turnstile,
                              # rate-limit, auth, data access with fallbacks
```

### Content is data

No page copy lives in a component. Edit `src/content/*.ts` to change wording.
Stats, testimonials and case studies are seeded into Postgres on first read and
are then editable live in `/admin`.

---

## Data model (Drizzle)

`contact_messages` · `candidate_registrations` · `newsletter_subscribers` · `case_studies` · `stats` · `testimonials`

> **Note on Prisma:** this repository's runtime ships with Drizzle ORM as the
> Postgres layer, so the schema and queries are written in Drizzle rather than
> Prisma. Table shapes match the brief exactly (`ContactMessage`,
> `CandidateRegistration`, `NewsletterSubscriber`, plus the CMS tables), so
> porting to Prisma is a schema-file translation with no behavioural change.

---

## Forms & spam protection

* **Zod** schemas validate on the client (instant field errors) and again on the server.
* **Cloudflare Turnstile** is verified server-side at `challenges.cloudflare.com/turnstile/v0/siteverify`.
* **Rate limiting** — fixed window per IP (5 submissions / 10 min per form, 8 / 15 min for login).
* **CV upload** — PDF/DOC/DOCX, 5MB cap, validated on both sides.
* On success the submission is stored, the team is notified, and the sender gets an auto-reply.

---

## Admin console (`/admin`)

* HMAC-signed, httpOnly session cookie (8-hour expiry), rate-limited sign-in.
* Overview with live counts and latest enquiries.
* Messages / Candidates / Subscribers: search, sort, status toggle, delete **with undo**.
* Case studies / Stats / Testimonials: full create, edit, publish toggle and delete from a side drawer — changes appear on the public site on the next revalidation (60s).

---

## Accessibility & performance

* WCAG AA colour contrast, visible focus rings, skip link, semantic landmarks.
* Full keyboard support: nav, tabs, accordion, stepper, drawer and forms.
* `prefers-reduced-motion` collapses every animation to a simple fade.
* `next/image` with descriptive alt text, lazy-loaded iframes, no client JS beyond interactive islands.
* Per-page metadata, Open Graph + Twitter cards, canonical URLs, Organization JSON-LD.

---

## Deploying to Vercel

1. Push the repo and import it in Vercel.
2. Attach a Postgres database and set `DATABASE_URL`.
3. Add the remaining environment variables from the table above.
4. Set the build command to `npx drizzle-kit push && next build` (or run the push once from your machine against the production database).
5. Verify your Resend sending domain, then add `RESEND_API_KEY` and `RESEND_FROM`.
6. Add the Turnstile keys and point the widget at your production hostname.

---

## Copy still awaiting client sign-off

`/clients` and `/candidates` were reconstructed from the source site's structure because the originals only loaded as snippets. Both pages render a visible **Draft** banner and expose the flag in `src/content/services.ts` / `src/content/candidates.ts` (`reviewFlag`). Home-page testimonials are also placeholders — swap them in `/admin → Testimonials`.