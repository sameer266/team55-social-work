---
name: new-section
description: Build a new page section or a whole new page for the Team555 site that matches the existing design system (tokens, SectionHeading, PageHero, site-container, section-y). Use when adding or redesigning any section, page, or landing block.
---

# Build a new section or page

Goal: the new work should look like it was always part of the site. Read `CLAUDE.md` (design system + content rules) first.

## 1. Find the closest existing pattern
- Look in `components/sections/`, `components/home/` and the page folders for a section with a similar job
  (stats, cards grid, testimonial, CTA, timeline, FAQ). Copy its structure rather than inventing a new one.
- If the frontend-design skill is available, use it for creative direction, but stay inside this site's tokens and type.

## 2. Data first
- Any org copy, number, contact detail, project or focus area goes in `lib/site-content.ts`,
  `lib/focus-areas.ts` or `lib/social-projects.ts`, with a type. The component maps over it.

## 3. Skeleton
```tsx
import { SectionHeading } from "@/components/ui/section-heading"

export function ExampleSection() {
  return (
    <section className="section-y bg-secondary">        {/* alternate bands: bg-background / bg-secondary / bg-foreground */}
      <div className="site-container">
        <SectionHeading
          eyebrow="Short label"
          title={<>Plain words then <em>emphasised words</em></>}
          description="One or two sentences."
        />
        {/* content */}
      </div>
    </section>
  )
}
```
- Dark band: `bg-foreground`, `tone="dark"`, text in `text-background` / `text-background/65`, accents in `accent`.
- New page: `app/<route>/page.tsx` starts with `<PageHero />` and exports `metadata` (title + description).
- Keep it a Server Component unless it needs state/effects; split the interactive bit into a small client child.

## 4. Check before finishing
- No raw colours or Tailwind palette colours; marigold only for Donate.
- Headings in order, one `h1` per page, decorative icons/images hidden from screen readers.
- Works at 375 / 768 / 1280 px (screenshot with Playwright if available).
- `npx tsc --noEmit` and `npm run build` pass.
