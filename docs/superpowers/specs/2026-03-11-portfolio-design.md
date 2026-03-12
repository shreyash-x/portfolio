# Portfolio Website — Design Spec

**Date:** 2026-03-11
**Author:** Shreyash
**Status:** Approved

---

## Context

A personal portfolio website for a full stack software developer. The goal is to establish a personal brand and online presence — expressive but polished, not just a resume dump. Built from scratch as a greenfield project.

---

## Approach

**Single scrolling landing page + separate blog** (Approach A).

The main site is one long page (Hero → About → Skills → Projects → Blog Preview → Footer) with smooth-scroll anchor navigation. The blog lives at `/blog` (listing) and `/blog/[slug]` (post) as separate Astro-powered routes. This gives maximum visual impact on the landing page while keeping the blog first-class.

---

## Tech Stack

- **Framework:** Astro 4+
- **Styling:** Tailwind CSS v3
- **Blog:** Astro Content Collections (MDX)
- **Deployment:** Vercel (static export)
- **Dark mode:** CSS custom properties + `class="dark"` on `<html>`, toggled via JS, persisted in `localStorage`

---

## Design System

### Color Palette

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg` | `#f9f7f1` | `#161614` | Page background |
| `--bg-nav` | `#f2efe6` | `#1c1c19` | Nav, footer |
| `--bg-card` | `#fdfcf8` | `#1e1e1b` | Cards, project tiles |
| `--border` | `#e5e1d6` | `#2e2e2a` | Dividers, card borders |
| `--text-heading` | `#111111` | `#f0efe8` | Headings |
| `--text-body` | `#6b7280` | `#9ca3af` | Body copy (intentionally cool-gray against warm neutrals — creates subtle contrast depth) |
| `--green` | `#16a34a` | `#16a34a` | CTA buttons, section labels, accent |
| `--green-tag-bg` | `#f0fdf4` | `#0f2918` | Skill tag backgrounds |
| `--green-tag-text` | `#15803d` | `#4ade80` | Skill tag text |
| `--green-tag-border` | `#bbf7d0` | `#14532d` | Skill tag borders |

### Typography

- **Font:** System font stack (`system-ui, -apple-system, sans-serif`) — no external font load
- **Headings:** `font-weight: 800`, `color: var(--text-heading)`
- **Section labels:** `uppercase`, `letter-spacing: 0.1em`, `font-size: 0.7rem`, `color: var(--green)`
- **Body:** `font-weight: 400`, `line-height: 1.7`, `color: var(--text-body)`
- **Monospace (skill tags, code):** `font-family: monospace`

### Dark Mode Toggle

- Icon: `🌙` in light mode, `☀️` in dark mode — small bordered button in the nav
- Mechanism: toggle `dark` class on `<html>`, store in `localStorage`
- Default: system preference via `prefers-color-scheme`, overridable by user

---

## Site Structure

```
/                   ← Main scrolling page
/blog               ← Blog post listing
/blog/[slug]        ← Individual blog post (MDX)
```

### File / Directory Layout

```
src/
  components/
    Nav.astro
    Hero.astro
    About.astro
    Skills.astro
    Projects.astro
    BlogPreview.astro
    Footer.astro
    BlogCard.astro       ← used in BlogPreview + /blog listing
    ProjectCard.astro
    DarkModeToggle.astro
  layouts/
    Base.astro           ← <html>, <head>, theme script, Nav, Footer
    BlogPost.astro       ← prose layout for /blog/[slug]
  pages/
    index.astro          ← assembles all section components
    blog/
      index.astro        ← lists all posts
      [slug].astro       ← renders individual MDX post (flat slugs only)
  content/
    config.ts            ← Astro content collection schema (must be here, not in blog/)
    blog/                ← MDX files, one per post
  styles/
    global.css           ← CSS custom properties, Tailwind base
public/
  avatar.jpg             ← profile photo (to be added)
  cv.pdf                 ← downloadable resume (to be added)
```

---

## Page Sections

### Nav
- Fixed/sticky at top
- Left: `S.` logo mark (the `.` in green)
- Right: anchor links (About · Skills · Projects · Blog) + green Contact button + dark mode toggle
- Transparent on scroll top, slight background blur when scrolled

### Hero
- Eyebrow: `FULL STACK SOFTWARE ENGINEER` (uppercase, muted)
- H1: `Hi, I'm Shreyash.`
- Tagline: 1–2 lines, personal and direct (filled from content)
- CTAs: `View Projects →` (green button) + `Download CV` (outlined button)

### About
- Section label: `ABOUT`
- Avatar (circular, green ring border) + name + bio paragraph
- Bio: 3–4 sentences, human tone — who you are, what drives you

### Skills & Stack
- Section label: `SKILLS & STACK`
- Two visual groups: primary skills (green tags) + secondary/other (muted tags)
- Tags use monospace font

### Projects
- Section label: `PROJECTS`
- 2–4 `ProjectCard` components — each shows: name, description, tech tags, GitHub/live link
- Cards on `--bg-card` background with `--border` border

### Blog Preview (on main page)
- Section label: `LATEST POSTS`
- 3 `BlogCard` components in a row — each shows: cover image, title, date + read time
- `All posts →` link to `/blog`

### Footer
- Short CTA: "Let's build something together"
- Green `Get in touch →` button (mailto or contact form link)
- Social links: GitHub · LinkedIn · Email
- Contact CTA (`Get in touch →` in footer, `Contact` in nav) both link to `mailto:` — no contact form. Email address to be filled during implementation.

---

## Blog

### Content Collection Schema (`src/content/blog/config.ts`)

```ts
title: string
description: string
pubDate: Date
coverImage?: string   // optional, shown in BlogCard; falls back to a green gradient placeholder
readTime?: string     // e.g. "5 min read"; if omitted, auto-calculated from word count at build time
```

### `/blog` listing
- Page title: `Writing`
- Full list of posts sorted by date descending
- Each row: `BlogCard` (image + title + date/read time)

### `/blog/[slug]`
- Layout: `BlogPost.astro` — centered prose, max-width ~65ch
- Back link: `← All posts`
- Code blocks: syntax highlighted (Shiki, built into Astro)
- Cover image rendered at top if provided

---

## Interactions & Animations

- Smooth scroll for anchor nav links
- Nav background: transparent + no shadow at top; `--bg-nav` + `backdrop-blur-sm` + subtle bottom border when scrolled (CSS transition on scroll event)
- Dark mode toggle: instant class swap, no flash on load (inline script in `<head>`)
- Subtle hover states on cards (slight border color shift, no heavy transforms)

---

## Content Needed (to fill during implementation)

- [ ] Bio text (from resume / LinkedIn PDF)
- [ ] Skills list (primary + secondary)
- [ ] Project entries (name, description, tech, links)
- [ ] Avatar photo (`public/avatar.jpg`)
- [ ] CV PDF (`public/cv.pdf`)
- [ ] Tagline / hero one-liner

---

## Verification

1. `npm run dev` → all pages render without errors
2. Light/dark toggle works; preference persists on reload
3. Blog MDX renders correctly with a sample post
4. `View Projects` CTA scrolls to Projects section
5. `Download CV` triggers PDF download
6. `npm run build` → clean static output, no type errors
7. Deploy preview on Vercel renders correctly
