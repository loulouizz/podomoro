# Podomoro UI Refresh — Design Spec

**Date:** 2026-03-24
**Status:** Approved

## Overview

A focused visual polish of the Podomoro landing page to make it more pleasant and polished, without changing structure or content. The direction is **Clean & Minimal** — restrained, elegant, using the existing dark background and purple accent color with more refinement.

## Design Decisions (User-Approved)

| Question | Choice |
|---|---|
| Overall visual direction | C — Clean & Minimal |
| Feature card style | B — Frosted Glass |
| Hero treatment | A — Ghost Button + Dot Grid |
| Background color | Keep `#212121` / `#262626` |

## Changes

### 1. Global Tokens

- Keep `--bg-primary: #212121` and `--bg-secondary: #262626` unchanged
- Remove the hardcoded `#8c05c1` color on `.btn-cta` — replace with `var(--purple-accent)`

### 2. Hero Section

**Bug fix (critical):**
`.hero-title` currently uses `color: var(--purple-900)` which is `#4A148C` — nearly invisible against the dark background. Change to `color: var(--text-primary)` (`#ffffff`).

**Tagline treatment:**
Add `text-transform: uppercase` and `letter-spacing: 0.06em` to `.hero-tagline`.

**Background dot grid:**
Add a subtle dot pattern to `.hero` via `background-image: radial-gradient(rgba(123,97,255,0.12) 1px, transparent 1px)` at `background-size: 24px 24px`.

**Top accent line:**
Add a `::before` pseudo-element to `.hero` — a 1px horizontal gradient line (`transparent → #7B61FF → transparent`) at the very top of the section.

**CTA button — ghost/outlined:**
Change `.btn-cta` from filled to outlined:
- `background: transparent`
- `border: 1.5px solid var(--purple-accent)`
- `color: var(--purple-accent)`
- Hover: `background: rgba(123,97,255,0.08)`, keep border, no transform change

### 3. Feature Cards — Frosted Glass

Change `.feature-card` styling:
- `background: rgba(255, 255, 255, 0.04)` (replaces `var(--bg-surface)`)
- `border: 1px solid rgba(255, 255, 255, 0.08)` (replaces current purple-tinted border)
- Hover: `border-color: rgba(123, 97, 255, 0.3)` + `box-shadow: 0 8px 32px rgba(123, 97, 255, 0.1)`
- Increase padding from `32px 24px` to `36px 28px` for more breathing room

### 4. Nav — Gradient Accent Line

Replace the current `border-bottom: 1px solid rgba(123, 97, 255, 0.1)` on `.nav` with a gradient pseudo-element at the bottom:
- `border-bottom: none`
- `::after` pseudo-element: `height: 1px`, `background: linear-gradient(90deg, transparent, #7B61FF, transparent)`

## What Does Not Change

- Background colors (`#212121`, `#262626`)
- Layout structure (hero, story, features, steps, roadmap, footer)
- Mobile responsive behavior
- Scroll reveal animations
- i18n / language selector
- Story, Steps, Roadmap, Footer sections — no visual changes beyond inherited bg

## Files to Edit

- `style.css` — all visual changes
- `index.html` — no changes needed (the title color fix is in CSS)

## Acceptance Criteria

- Hero title "PODOMORO" is clearly legible against the dark background
- Hero has a visible dot grid texture and top accent line
- CTA button is ghost/outlined style
- Feature cards have frosted glass appearance
- Nav bottom border is a gradient line
- No layout or mobile regressions
