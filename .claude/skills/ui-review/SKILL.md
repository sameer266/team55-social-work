---
name: ui-review
description: Audit a page or component of the Team555 site for visual design consistency, accessibility (WCAG 2.2 AA), responsiveness, performance and social-work content tone, then report prioritised fixes. Use when asked to review, polish, audit or "make better" any page.
---

# UI / UX review

Target: the route or component the user names (default: the home page `/`).

## 1. Look at it for real
- Start `npm run dev` in the background if it isn't running.
- With Playwright, open `http://localhost:3000/<route>` and take full-page screenshots at **375px, 768px and 1280px**.
- With chrome-devtools-mcp (if available), run a performance trace and note LCP, CLS and large images.

## 2. Check against the site's rules (see CLAUDE.md)
**Design consistency**
- Uses tokens only; `section-y` + `site-container`; `SectionHeading` / `PageHero` instead of one-offs.
- Alternating section bands; spacing and type scale match neighbouring sections; marigold only on Donate.

**Accessibility**
- Contrast ≥ 4.5:1 for body text (green text on ivory must be `accent-ink`).
- One `h1`, logical heading order, landmarks, alt text, labelled inputs, visible focus, keyboard-reachable menus/modals.
- Touch targets ≥ 44px on mobile; motion respects reduced-motion.

**UX & conversion**
- Is the next step (Join / Donate / Partner) obvious on every screen height? Does the page tell a clear story?
- Forms: clear labels, errors, success state.

**Content (social-work ethics)**
- Communities shown with dignity and agency; no pity framing. Claims are specific and match `lib/` data.
- Figures identical to other pages.

**Performance**
- `next/image` with correct `sizes`; `priority` only on the hero image; no unnecessary `"use client"`.

## 3. Report
List findings grouped as **Must fix / Should fix / Nice to have**, each with `file:line`, what's wrong,
and the concrete change. Ask before applying large redesigns; small, clear fixes can be applied directly if the user asked for fixes.
