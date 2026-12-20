# Team555 Nepal — website

Marketing site for **Team555 Nepal**, a youth-led social work / community service organisation
(education, environment, healthcare, community relief). Audience: young Nepalis who might volunteer,
donors, and partner organisations. Every page should move a visitor toward **Join / Volunteer, Donate, or Partner**.

## Stack

- Next.js 16 (App Router, React Server Components), React 19, TypeScript
- Tailwind CSS v4 (CSS-first config in `app/globals.css`, no `tailwind.config`)
- shadcn/ui (new-york style) in `components/ui/`, Radix primitives, `lucide-react` icons
- Fonts via `next/font`: Mukta (body, `font-sans`) and Archivo (display, `font-display`)
- `@vercel/analytics`. Originally scaffolded with v0.

## Commands

Package manager is **npm** (`package-lock.json`). Don't add a `pnpm-lock.yaml` or `yarn.lock`: Vercel picks its installer from the lockfile, and a stale pnpm lockfile broke the deploy.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build — run before saying a change is done
npm run lint    # NOTE: eslint is not installed yet, so this currently fails
```

`next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so the build will NOT catch type errors.
Check types with `npx tsc --noEmit`.

## Layout

```
app/                     routes: / , /about, /what-we-do, /what-we-do/[slug], /projects, /projects/[id], /gallery, /join
components/<page>/       sections used by one page (home/, about/, projects/, join/, gallery/)
components/sections/     sections shared by several pages (mission, focus areas, testimonials…)
components/ui/           shadcn primitives + site primitives: page-hero.tsx, section-heading.tsx
lib/site-content.ts      org copy, stats, contact details — single source of truth
lib/focus-areas.ts       the 6 focus areas (drives /what-we-do/[slug])
lib/social-projects.ts   project list (drives /projects and /projects/[id])
```

`styles/globals.css` is the unused shadcn default — the real stylesheet is `app/globals.css`.

## Content rules

- **Never hard-code org facts, figures or contact details in components.** Read them from `lib/site-content.ts`,
  `lib/focus-areas.ts` or `lib/social-projects.ts`, and add new ones there.
- Stats and impact numbers must match across pages; they all come from the `lib/` files.
- Tone: warm, direct, hopeful, specific. Show communities as partners with agency, never as objects of pity
  (no "poor villagers", "helpless", before/after poverty imagery). Prefer concrete outcomes ("500+ students supported") over vague claims.
- Team555 is based in **Bhaktapur** (`organization.base`); say Bhaktapur, not Kathmandu, for where the team is.
- Use Nepali names and places accurately (e.g. Bhaktapur, Bagmati, Kathmandu). British/Commonwealth spelling is used in comments (`organisation`); site copy follows the existing text.

## Design system (read before touching UI)

Colours come from the logo and Nepal's flag. Defined as tokens in `app/globals.css`; use the Tailwind token
classes — **no raw hex/rgb/oklch values or Tailwind palette colours (`red-600`, `gray-500`…) in components.**

| Token | Use |
|---|---|
| `background` (white) / `foreground` (navy ink) | page and text. Dark bands use `bg-foreground` + `text-background`, not black |
| `primary` (flag blue) | the stats band, secondary buttons, progress bars |
| `secondary` / `muted` (snow) | alternating section bands |
| `crimson` (flag red) | **the one main action** ("Volunteer with us"), step markers, quote rules. Nothing else |
| `accent` (sky) | text/icons on navy, blue, or photo surfaces only |
| `accent-ink` | crimson dark enough for small text on white (category labels) |
| `marigold` / `marigold-ink` | **reserved for Donate / giving actions only** |

Type: **Archivo** (`font-display`, condensed `wdth 80`, weight 750, tight leading) for headlines; **Mukta** (`font-sans`,
Latin + Devanagari) for body at 17px. Headlines are sentence case and one colour — no accent word, no italics.

Rules that keep the site from looking templated:

- **No eyebrow labels** above headings, no all-caps labels, no `A · B · C` meta strings.
- **One signature element:** Nepal's flag waving on its pole in the home hero (`components/home/nepal-flag.tsx`,
  WebGL cloth with lighting; still pose under reduced motion; static fallback without WebGL). Don't add a second one.
- Prefer **ruled lists** (hairline `divide-y`) and photo-led columns over grids of identical bordered cards with icon chips.
- Numbers only where content is a real sequence (How we work).
- Secondary links are underlined text (`underline underline-offset-8 decoration-foreground/30`), not outline buttons.

Patterns to reuse instead of reinventing:

- **Every section** uses `section-y` (vertical rhythm) and a `site-container` inner wrapper (width + gutters).
  Home bands alternate white / `bg-secondary`, with one `bg-primary` band (stats) and the navy CTA before the footer.
- **Section titles** use `<SectionHeading title description align tone as />`. Use `tone="dark"` on navy/blue bands.
- **Inner page heroes** use `<PageHero />` (`components/ui/page-hero.tsx`). Don't build one-off heroes.
- **Sequences** (How we work, Join steps) use `<NumberedSteps />` (`components/ui/numbered-steps.tsx`).
- **Page endings:** `<NextStep />` (flag-blue band, defaults to the join CTA) or `<GetInvolved />` / `<CTASection />`
  (navy band with Volunteer / Donate / Partner). Every page ends with one of them.
- Primary CTA: `btn bg-crimson text-crimson-foreground hover:bg-crimson/90` (the `btn` utility sets size and shape).
- Images: `next/image` with `fill` + `sizes`, `alt=""` for decorative backgrounds, descriptive alt otherwise.
  Photos behind text get a `foreground/…` overlay so they stay on-palette and readable.
- Icons: `lucide-react`, `aria-hidden="true"` when decorative. Don't put icons in tinted chips as decoration.
- Testimonials are attributed by role and event, not by name, until people agree to be quoted.

## Accessibility & quality bar

- WCAG 2.2 AA: text contrast ≥ 4.5:1 (use `accent-ink`, not `crimson` or `accent`, for small red text on white).
- Keep the skip link, visible `:focus-visible` outlines, semantic landmarks, one `h1` per page, labelled form fields.
- Respect `prefers-reduced-motion` (a global rule already exists in `globals.css`).
- Mobile first: check 375px, 768px and 1280px widths. No horizontal scroll.
- Server Components by default; add `"use client"` only for real interactivity (forms, filters, modals, counters).

## Known issues / backlog

- **Photos and videos come from `lib/media.ts`.** Photos live in `public/images/team/`, videos in `public/videos/`
  (all exported from the team's Google Drive). Original phone videos are HEVC `.MOV`, which Chrome/Firefox can't play:
  always convert to H.264 MP4 (540p, `-crf 30 -maxrate 900k -movflags +faststart`) plus a poster `.jpg` before adding.
  To add media: put the file in the folder, add an entry with real alt text / title to `photos` or `videos`, then use it.
  Never hard-code image or video URLs.
- **Team555 was founded in 2024.** Keep every figure modest and backed by a photo or record. `siteStats`, focus-area
  outcomes and project details were counted from the team's photos (group sizes, dated 2026 events) and should be
  replaced with the team's own totals when available. Milestone dates come from the photos' capture dates.
- `public/images/IMG_6029.HEIC` can't be displayed by most browsers — convert to JPG/WebP before using.
- Testimonials (`lib/site-content.ts`) are placeholder quotes written to match real events. Replace with real, consented quotes.
- `ignoreBuildErrors: true` in `next.config.mjs`. Remote images must be listed in `images.remotePatterns` there.
- The Join form sends each submission by email (server action `app/join/actions.ts`, nodemailer + Gmail SMTP).
  Needs `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `JOIN_FORM_TO` in `.env.local` locally and in the host's env vars in production.
  The footer newsletter form still has no backend.
- Social URLs (`siteContact.social`) are empty, so the icons are hidden; `/privacy` and `/terms` don't exist, so the footer `legalLinks` list is empty.
- Set `NEXT_PUBLIC_SITE_URL` in production (used for absolute Open Graph URLs; falls back to https://team555.org).
- ESLint is referenced by `npm run lint` but not installed.
- The main Join CTA label is `joinCtaLabel` in `lib/site-content.ts` — reuse it, don't write new variants.

## Working with Claude here

- Project plugins (in `.claude/settings.json`): `frontend-design`, `playwright`, `modern-web-guidance`, `chrome-devtools-mcp`.
- After UI changes, run the dev server and use Playwright to screenshot the page at mobile and desktop widths before calling it done.
- Project skills: `/new-section` (build a section or page that fits the design system) and `/ui-review` (audit a page for design, a11y and content).
