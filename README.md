# BAHJA Manpower Company — Website

A modern, multi-page recruitment agency website built with **Next.js 14 (App Router)**,
**TypeScript**, and **Tailwind CSS**.

Pages: Home · About · Categories · Requirements · Our Team · Contact (with a working
application form scaffold).

## Design

- **Palette** — deep teal-navy (`ink`), warm sand background (`sand`), desert gold (`gold`),
  coral accent for calls-to-action (`coral`), and a sea-teal secondary (`teal`).
- **Type** — Fraunces (display headings) paired with Inter (body/UI), loaded via
  `next/font/google` so there's no external font request at runtime.
- **Signature element** — `components/RouteMap.tsx`, a custom SVG showing the dotted travel
  routes from Addis Ababa to five Gulf destinations. It's the visual throughline of the
  brand: every placement is a real journey, mapped.

## Getting started

Requires **Node.js 18.18+**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Project structure

```
app/
  layout.tsx          Root layout — fonts, <Header>/<Footer>, metadata
  page.tsx             Home
  about/page.tsx
  categories/page.tsx  Job sectors
  requirements/page.tsx
  team/page.tsx
  contact/page.tsx     Application form + HQ info
  api/contact/route.ts API route the contact form posts to (see below)
  globals.css
components/
  Header.tsx, Footer.tsx, Logo.tsx
  Button.tsx, SectionHead.tsx, PageHero.tsx, CtaBanner.tsx, StatBand.tsx
  JobCard.tsx, RequirementCard.tsx, TeamCard.tsx, ContactForm.tsx
  RouteMap.tsx         Signature SVG visual
  icons.tsx            Icon lookup maps (lucide-react)
lib/
  data.ts              All site copy & content lives here
```

## Editing content

Almost everything — nav links, stats, job sectors, requirements, team bios, company
phone/email/address — lives in **`lib/data.ts`**. Edit that one file to rebrand copy
without touching components.

## Connecting the contact form to a real backend

`components/ContactForm.tsx` already posts a `FormData` payload (including the two file
uploads) to `app/api/contact/route.ts`. That route currently just validates the fields and
logs the submission so you can confirm the form works end-to-end. To make it production
ready, open `app/api/contact/route.ts` and wire in one or more of:

- A database or storage bucket (e.g. Postgres + S3/Cloudflare R2) to persist applicants and
  uploaded documents.
- A transactional email provider (Resend, SendGrid, Postmark) to notify your team.
- A Telegram bot or WhatsApp Business API call to forward the submission instantly.

## Notes

- `public/logo.jpg` ships with a simple placeholder badge (ink background, gold "B") so the
  site runs immediately. Swap in your real logo by replacing that file — `components/Logo.tsx`
  automatically crops it into the circular badge shown in the header and footer. A square
  image at least 200×200px works best since it's cropped with `object-cover`.
- Team member photos use generated initials avatars (no stock images required) — swap in
  real photos later by replacing `components/TeamCard.tsx` with an `<Image>` once you have
  them.
- The map embed on the Contact page is a placeholder `div` — drop in a Google Maps `<iframe>`
  for your real office location.
- A language switcher (e.g. English/Amharic) was intentionally left out of this build to
  keep the codebase simple; `next-intl` or `next-i18next` are good options if you want to
  add it later.
