# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimalist personal portfolio website with a scrolling landing page, blog system, and light/dark mode toggle.

**Architecture:** Single Astro 4 app — a long scrolling `index.astro` assembles all section components (Hero, About, Skills, Projects, BlogPreview, Footer) inside a `Base.astro` layout. The blog lives at `/blog` (listing) and `/blog/[slug]` (MDX post rendered in `BlogPost.astro`). Dark mode is controlled by a `dark` class on `<html>`, toggled via JS, persisted in `localStorage`, and initialized via an inline `<head>` script to prevent flash.

**Tech Stack:** Astro 4, Tailwind CSS v3, MDX (Astro content collections), Vercel static deployment

---

## File Map

```
src/
  components/
    Nav.astro              ← sticky nav: logo, anchor links, dark mode toggle
    DarkModeToggle.astro   ← 🌙/☀️ button, emits class on <html>
    Hero.astro             ← name, tagline, two CTAs
    About.astro            ← avatar + bio paragraph
    Skills.astro           ← primary (green) + secondary (muted) skill tags
    ProjectCard.astro      ← single project: name, desc, tech tags, links
    Projects.astro         ← section wrapper, renders ProjectCard list
    BlogCard.astro         ← cover image + title + date/read time
    BlogPreview.astro      ← "Latest Posts" section on main page, 3 BlogCards
    Footer.astro           ← CTA + social links
  layouts/
    Base.astro             ← <html>, <head> (theme init script), Nav, slot, Footer
    BlogPost.astro         ← centered prose layout for /blog/[slug]
  pages/
    index.astro            ← assembles Hero, About, Skills, Projects, BlogPreview
    blog/
      index.astro          ← /blog listing page
      [slug].astro         ← /blog/[slug] post renderer
  content/
    config.ts              ← blog collection schema (MUST be here, not in blog/)
    blog/
      hello-world.mdx      ← sample post for development
  styles/
    global.css             ← CSS custom properties (light + dark), Tailwind base
public/
  avatar.jpg               ← placeholder until real photo added
  cv.pdf                   ← placeholder until real CV added
```

---

## Chunk 1: Project Scaffold & Design System

### Task 1: Scaffold Astro project with Tailwind

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `tsconfig.json`
- Create: `src/styles/global.css`
- Create: `src/env.d.ts`

- [ ] **Step 1: Init Astro project**

Run inside `/home/shreyash/projects/portfolio`:
```bash
npm create astro@latest . -- --template minimal --no-install --no-git --yes
```
Expected: Astro project files created (astro.config.mjs, tsconfig.json, src/pages/index.astro, etc.)

- [ ] **Step 2: Install dependencies**

```bash
npm install
```
Expected: `node_modules/` created, no errors.

- [ ] **Step 3: Add Tailwind integration**

```bash
npx astro add tailwind --yes
```
Expected: `tailwind.config.mjs` created, `astro.config.mjs` updated to include `@astrojs/tailwind`, `@tailwindcss/typography` mentioned in output.

- [ ] **Step 4: Install Tailwind typography plugin (for blog prose)**

```bash
npm install -D @tailwindcss/typography
```

- [ ] **Step 5: Update tailwind.config.mjs**

Replace the generated file with:
```js
// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [
    (await import('@tailwindcss/typography')).default,
  ],
}
```

- [ ] **Step 6: Verify dev server starts**

```bash
npm run dev
```
Expected: `Local: http://localhost:4321/` — open in browser, should show default Astro page. Kill with Ctrl+C.

- [ ] **Step 7: Commit scaffold**

```bash
git init
git add .
git commit -m "chore: scaffold Astro + Tailwind project"
```

---

### Task 2: Design system — CSS custom properties

**Files:**
- Modify: `src/styles/global.css`
- Modify: `tailwind.config.mjs`

- [ ] **Step 1: Write global.css with CSS custom properties**

Replace `src/styles/global.css` with:
```css
/* src/styles/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #f9f7f1;
  --bg-nav: #f2efe6;
  --bg-card: #fdfcf8;
  --border: #e5e1d6;
  --text-heading: #111111;
  --text-body: #6b7280;
  --green: #16a34a;
  --green-tag-bg: #f0fdf4;
  --green-tag-text: #15803d;
  --green-tag-border: #bbf7d0;
  --green-tag-bg-muted: #edeae0;
  --green-tag-text-muted: #6b7280;
  --green-tag-border-muted: #d6d2c5;
}

.dark {
  --bg: #161614;
  --bg-nav: #1c1c19;
  --bg-card: #1e1e1b;
  --border: #2e2e2a;
  --text-heading: #f0efe8;
  --text-body: #9ca3af;
  --green: #16a34a;
  --green-tag-bg: #0f2918;
  --green-tag-text: #4ade80;
  --green-tag-border: #14532d;
  --green-tag-bg-muted: #1e1e1b;
  --green-tag-text-muted: #6b7280;
  --green-tag-border-muted: #2e2e2a;
}

body {
  background-color: var(--bg);
  color: var(--text-body);
  transition: background-color 0.2s ease, color 0.2s ease;
}

html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 2: Extend Tailwind config to expose CSS vars as utilities**

Update `tailwind.config.mjs`:
```js
// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-nav': 'var(--bg-nav)',
        'bg-card': 'var(--bg-card)',
        border: 'var(--border)',
        heading: 'var(--text-heading)',
        body: 'var(--text-body)',
        green: 'var(--green)',
        'tag-bg': 'var(--green-tag-bg)',
        'tag-text': 'var(--green-tag-text)',
        'tag-border': 'var(--green-tag-border)',
        'tag-bg-muted': 'var(--green-tag-bg-muted)',
        'tag-text-muted': 'var(--green-tag-text-muted)',
        'tag-border-muted': 'var(--green-tag-border-muted)',
      },
    },
  },
  plugins: [
    (await import('@tailwindcss/typography')).default,
  ],
}
```

- [ ] **Step 3: Start dev server and verify no CSS errors**

```bash
npm run dev
```
Expected: Server starts cleanly, no PostCSS errors in terminal.

- [ ] **Step 4: Commit design system**

```bash
git add src/styles/global.css tailwind.config.mjs
git commit -m "feat: add CSS custom properties design system with dark mode vars"
```

---

## Chunk 2: Base Layout, Nav & Dark Mode Toggle

### Task 3: DarkModeToggle component

**Files:**
- Create: `src/components/DarkModeToggle.astro`

- [ ] **Step 1: Create the toggle component**

```astro
---
// src/components/DarkModeToggle.astro
// No props — reads/writes class on <html> and persists to localStorage
---
<button
  id="theme-toggle"
  aria-label="Toggle dark mode"
  class="border border-[var(--border)] rounded px-2 py-1 text-sm text-body hover:border-green transition-colors"
>
  <span id="theme-icon">🌙</span>
</button>

<script>
  const toggle = document.getElementById('theme-toggle')!;
  const icon = document.getElementById('theme-icon')!;

  function updateIcon() {
    icon.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
  }

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateIcon();
  });

  // Sync icon on load (class already set by inline script in Base.astro)
  updateIcon();
</script>
```

- [ ] **Step 2: Verify component has no syntax errors**

```bash
npx astro check
```
Expected: 0 errors.

---

### Task 4: Nav component

**Files:**
- Create: `src/components/Nav.astro`

- [ ] **Step 1: Create Nav**

```astro
---
// src/components/Nav.astro
import DarkModeToggle from './DarkModeToggle.astro';
---
<header
  id="site-nav"
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
>
  <nav class="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
    <!-- Logo -->
    <a href="/" class="font-extrabold text-base text-heading">
      S<span class="text-green">.</span>
    </a>

    <!-- Links -->
    <div class="flex items-center gap-6 text-sm text-body">
      <a href="/#about" class="hover:text-heading transition-colors">About</a>
      <a href="/#skills" class="hover:text-heading transition-colors">Skills</a>
      <a href="/#projects" class="hover:text-heading transition-colors">Projects</a>
      <a href="/blog" class="hover:text-heading transition-colors">Blog</a>
      <a
        href="mailto:YOUR_EMAIL@example.com"
        class="bg-green text-white px-3 py-1 rounded text-sm font-semibold hover:opacity-90 transition-opacity"
      >
        Contact
      </a>
      <DarkModeToggle />
    </div>
  </nav>
</header>

<script>
  // Add background when scrolled
  const nav = document.getElementById('site-nav')!;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.style.backgroundColor = 'var(--bg-nav)';
      nav.style.backdropFilter = 'blur(8px)';
      nav.style.borderBottom = '1px solid var(--border)';
    } else {
      nav.style.backgroundColor = 'transparent';
      nav.style.backdropFilter = 'none';
      nav.style.borderBottom = 'none';
    }
  });
</script>
```

- [ ] **Step 2: Verify no errors**

```bash
npx astro check
```
Expected: 0 errors.

---

### Task 5: Footer component

**Files:**
- Create: `src/components/Footer.astro`

- [ ] **Step 1: Create Footer**

```astro
---
// src/components/Footer.astro
---
<footer class="bg-[var(--bg-nav)] border-t border-[var(--border)] py-12 mt-24">
  <div class="max-w-4xl mx-auto px-6 text-center">
    <p class="text-body text-sm mb-4">Let's build something together</p>
    <a
      href="mailto:YOUR_EMAIL@example.com"
      class="inline-block bg-green text-white px-5 py-2 rounded font-semibold text-sm hover:opacity-90 transition-opacity"
    >
      Get in touch →
    </a>
    <div class="flex justify-center gap-6 mt-6 text-sm text-body">
      <a href="https://github.com/YOUR_GITHUB" target="_blank" rel="noopener" class="hover:text-heading transition-colors">GitHub</a>
      <a href="https://linkedin.com/in/YOUR_LINKEDIN" target="_blank" rel="noopener" class="hover:text-heading transition-colors">LinkedIn</a>
      <a href="mailto:YOUR_EMAIL@example.com" class="hover:text-heading transition-colors">Email</a>
    </div>
    <p class="text-xs text-body mt-8 opacity-50">© 2026 Shreyash. Built with Astro.</p>
  </div>
</footer>
```

---

### Task 6: Base layout

**Files:**
- Create: `src/layouts/Base.astro`

- [ ] **Step 1: Create Base.astro**

```astro
---
// src/layouts/Base.astro
import Nav from '../components/Nav.astro';
import Footer from '../components/Footer.astro';
import '../styles/global.css';

interface Props {
  title?: string;
  description?: string;
}

const {
  title = 'Shreyash — Full Stack Software Engineer',
  description = 'Full stack software developer who loves building software to solve problems.',
} = Astro.props;
---
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <title>{title}</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

    <!-- Prevent flash of wrong theme: runs before paint -->
    <script is:inline>
      (function () {
        const stored = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (stored === 'dark' || (!stored && prefersDark)) {
          document.documentElement.classList.add('dark');
        }
      })();
    </script>
  </head>
  <body class="min-h-screen">
    <Nav />
    <main class="pt-16">
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

- [ ] **Step 2: Update src/pages/index.astro to use Base layout**

```astro
---
// src/pages/index.astro
import Base from '../layouts/Base.astro';
---
<Base>
  <p class="text-center py-32 text-heading font-bold text-2xl">Coming soon</p>
</Base>
```

- [ ] **Step 3: Start dev server and verify**

```bash
npm run dev
```
Open `http://localhost:4321` — should see: sticky nav with logo + links + toggle, "Coming soon" text, footer. Toggle dark mode — background should switch, no flash on reload.

- [ ] **Step 4: Commit layout foundation**

```bash
git add src/
git commit -m "feat: add Base layout, Nav, Footer, and DarkModeToggle"
```

---

## Chunk 3: Landing Page Sections

### Task 7: Hero section

**Files:**
- Create: `src/components/Hero.astro`

- [ ] **Step 1: Create Hero**

```astro
---
// src/components/Hero.astro
---
<section class="max-w-4xl mx-auto px-6 py-28 md:py-36">
  <p class="text-xs uppercase tracking-widest text-body mb-4">
    Full Stack Software Engineer
  </p>
  <h1 class="text-4xl md:text-5xl font-extrabold text-heading mb-5 leading-tight">
    Hi, I'm Shreyash.
  </h1>
  <p class="text-body text-lg leading-relaxed max-w-xl mb-8">
    I build software that solves real problems. Passionate about clean code,
    thoughtful architecture, and great developer experience.
  </p>
  <div class="flex gap-4 flex-wrap">
    <a
      href="/#projects"
      class="bg-green text-white px-5 py-2.5 rounded font-semibold text-sm hover:opacity-90 transition-opacity"
    >
      View Projects →
    </a>
    <a
      href="/cv.pdf"
      download
      class="border border-[var(--border)] text-heading px-5 py-2.5 rounded font-semibold text-sm hover:border-green transition-colors"
    >
      Download CV
    </a>
  </div>
</section>
```

- [ ] **Step 2: Add Hero to index.astro**

```astro
---
// src/pages/index.astro
import Base from '../layouts/Base.astro';
import Hero from '../components/Hero.astro';
---
<Base>
  <Hero />
</Base>
```

- [ ] **Step 3: Verify in browser**

```bash
npm run dev
```
Expected: Large hero section with name, tagline, two buttons. Both light and dark modes render cleanly.

---

### Task 8: About section

**Files:**
- Create: `src/components/About.astro`

- [ ] **Step 1: Create About**

```astro
---
// src/components/About.astro
---
<section id="about" class="max-w-4xl mx-auto px-6 py-16 border-t border-[var(--border)]">
  <p class="text-xs uppercase tracking-widest text-green font-semibold mb-8">About</p>
  <div class="flex gap-8 items-start flex-wrap md:flex-nowrap">
    <!-- Avatar -->
    <div class="flex-shrink-0">
      <img
        src="/avatar.jpg"
        alt="Shreyash"
        width="96"
        height="96"
        class="w-24 h-24 rounded-full object-cover ring-2 ring-green ring-offset-2 ring-offset-[var(--bg)]"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      />
      <!-- Fallback initials avatar (hidden unless image fails) -->
      <div
        style="display:none"
        class="w-24 h-24 rounded-full bg-gradient-to-br from-green-200 to-green-400 ring-2 ring-green ring-offset-2 ring-offset-[var(--bg)] flex items-center justify-center text-2xl font-extrabold text-green-800"
      >
        S
      </div>
    </div>
    <!-- Bio -->
    <div>
      <h2 class="text-xl font-extrabold text-heading mb-3">Shreyash</h2>
      <p class="text-body leading-relaxed max-w-2xl">
        I'm a full stack software developer who loves coding and building software
        to solve real problems. I care about writing clean, maintainable code and
        delivering experiences that actually work for people. When I'm not building
        something, I'm probably reading about how it could be built better.
      </p>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add to index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Hero from '../components/Hero.astro';
import About from '../components/About.astro';
---
<Base>
  <Hero />
  <About />
</Base>
```

- [ ] **Step 3: Add placeholder avatar and CV**

```bash
# Placeholder avatar SVG (replace with real photo later)
echo '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#16a34a"/><text x="100" y="120" font-size="80" text-anchor="middle" fill="white" font-family="sans-serif">S</text></svg>' > public/avatar.jpg

# Placeholder CV PDF (replace with real CV later)
echo '%PDF-1.0\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj 3 0 obj<</Type/Page/MediaBox[0 0 612 792]>>endobj\nxref\n0 4\n0000000000 65535 f\n0000000009 00000 n\n0000000058 00000 n\n0000000115 00000 n\ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n190\n%%EOF' > public/cv.pdf
```

- [ ] **Step 4: Verify in browser** — avatar shows with green ring, bio text renders cleanly in both modes.

---

### Task 9: Skills section

**Files:**
- Create: `src/components/Skills.astro`

- [ ] **Step 1: Create Skills**

```astro
---
// src/components/Skills.astro

const primary = ['TypeScript', 'JavaScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'];
const secondary = ['AWS', 'Redis', 'Python', 'Git', 'Linux', 'REST APIs'];
---
<section id="skills" class="max-w-4xl mx-auto px-6 py-16 border-t border-[var(--border)]">
  <p class="text-xs uppercase tracking-widest text-green font-semibold mb-8">Skills &amp; Stack</p>
  <div class="flex flex-wrap gap-2 mb-4">
    {primary.map(skill => (
      <span class="bg-[var(--green-tag-bg)] text-[var(--green-tag-text)] border border-[var(--green-tag-border)] px-3 py-1 rounded text-sm font-mono">
        {skill}
      </span>
    ))}
  </div>
  <div class="flex flex-wrap gap-2">
    {secondary.map(skill => (
      <span class="bg-[var(--green-tag-bg-muted)] text-[var(--green-tag-text-muted)] border border-[var(--green-tag-border-muted)] px-3 py-1 rounded text-sm font-mono">
        {skill}
      </span>
    ))}
  </div>
</section>
```

- [ ] **Step 2: Add to index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Hero from '../components/Hero.astro';
import About from '../components/About.astro';
import Skills from '../components/Skills.astro';
---
<Base>
  <Hero />
  <About />
  <Skills />
</Base>
```

- [ ] **Step 3: Verify** — primary skills show green tags, secondary show muted tags. Toggle dark mode — both tag styles adapt correctly.

---

### Task 10: ProjectCard + Projects section

**Files:**
- Create: `src/components/ProjectCard.astro`
- Create: `src/components/Projects.astro`

- [ ] **Step 1: Create ProjectCard**

```astro
---
// src/components/ProjectCard.astro
interface Props {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}
const { name, description, tech, github, live } = Astro.props;
---
<article class="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-5 hover:border-green transition-colors">
  <h3 class="font-extrabold text-heading mb-2">{name}</h3>
  <p class="text-body text-sm leading-relaxed mb-4">{description}</p>
  <div class="flex items-center gap-2 flex-wrap">
    {tech.map(t => (
      <span class="bg-[var(--green-tag-bg)] text-[var(--green-tag-text)] border border-[var(--green-tag-border)] px-2 py-0.5 rounded text-xs font-mono">
        {t}
      </span>
    ))}
    <div class="ml-auto flex gap-3 text-xs font-semibold">
      {github && (
        <a href={github} target="_blank" rel="noopener" class="text-green hover:opacity-75 transition-opacity">
          GitHub ↗
        </a>
      )}
      {live && (
        <a href={live} target="_blank" rel="noopener" class="text-green hover:opacity-75 transition-opacity">
          Live ↗
        </a>
      )}
    </div>
  </div>
</article>
```

- [ ] **Step 2: Create Projects section**

```astro
---
// src/components/Projects.astro
import ProjectCard from './ProjectCard.astro';

const projects = [
  {
    name: 'Project Alpha',
    description: 'A full-stack web app that solves X for Y users. Handles Z scale.',
    tech: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/YOUR_GITHUB/project-alpha',
  },
  {
    name: 'Project Beta',
    description: 'A CLI tool that automates repetitive tasks in software development workflows.',
    tech: ['Node.js', 'Docker'],
    github: 'https://github.com/YOUR_GITHUB/project-beta',
    live: 'https://example.com',
  },
];
---
<section id="projects" class="max-w-4xl mx-auto px-6 py-16 border-t border-[var(--border)]">
  <p class="text-xs uppercase tracking-widest text-green font-semibold mb-8">Projects</p>
  <div class="grid gap-4 md:grid-cols-2">
    {projects.map(p => <ProjectCard {...p} />)}
  </div>
</section>
```

- [ ] **Step 3: Add to index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Hero from '../components/Hero.astro';
import About from '../components/About.astro';
import Skills from '../components/Skills.astro';
import Projects from '../components/Projects.astro';
---
<Base>
  <Hero />
  <About />
  <Skills />
  <Projects />
</Base>
```

- [ ] **Step 4: Verify** — project cards render in a 2-column grid on desktop, stack on mobile. Hover shows green border.

- [ ] **Step 5: Commit landing sections**

```bash
git add src/
git commit -m "feat: add Hero, About, Skills, and Projects sections"
```

---

## Chunk 4: Blog System

### Task 11: Content collection schema + sample post

**Files:**
- Create: `src/content/config.ts`
- Create: `src/content/blog/hello-world.mdx`
- Modify: `astro.config.mjs`

- [ ] **Step 1: Enable MDX integration**

```bash
npx astro add mdx --yes
```
Expected: `@astrojs/mdx` added to `astro.config.mjs`.

- [ ] **Step 2: Create content collection config**

```ts
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    coverImage: z.string().optional(),
    readTime: z.string().optional(),
  }),
});

export const collections = { blog };
```

- [ ] **Step 3: Create sample MDX post**

```mdx
---
title: "Hello, World"
description: "My first post — what this blog is about and why I'm writing."
pubDate: "2026-03-11"
coverImage: ""
readTime: "2 min read"
---

## Why I'm writing

I've been building software for a while now, and writing is how I process what I learn.
This blog is a place to share thoughts on engineering, tools, and the craft of building things.

## What to expect

Short, direct posts. No fluff. Code when it helps. Opinions when I have them.

```js
console.log('Hello, World');
```

Stay curious.
```

- [ ] **Step 4: Verify Astro picks up the collection**

```bash
npx astro check
```
Expected: 0 errors, collection types generated.

---

### Task 12: BlogCard component

**Files:**
- Create: `src/components/BlogCard.astro`

- [ ] **Step 1: Create BlogCard**

```astro
---
// src/components/BlogCard.astro
interface Props {
  title: string;
  pubDate: Date;
  readTime?: string;
  coverImage?: string;
  slug: string;
}
const { title, pubDate, readTime, coverImage, slug } = Astro.props;

const formattedDate = pubDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
// Auto read time: if not provided, estimate from a placeholder (actual calculation happens in BlogPreview/blog index)
// readTime is optional — supply it in frontmatter for accuracy (auto-calculation is out of scope)
const displayReadTime = readTime;
---
<a
  href={`/blog/${slug}`}
  class="block bg-[var(--bg-card)] border border-[var(--border)] rounded-lg overflow-hidden hover:border-green transition-colors group"
>
  <!-- Cover image -->
  <div class="h-36 overflow-hidden bg-gradient-to-br from-green-100 to-green-200 dark:from-green-950 dark:to-green-900">
    {coverImage ? (
      <img
        src={coverImage}
        alt={title}
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
    ) : (
      <div class="w-full h-full flex items-center justify-center text-green opacity-30 text-4xl font-mono">//</div>
    )}
  </div>
  <!-- Content -->
  <div class="p-4">
    <h3 class="font-bold text-heading text-sm leading-snug mb-2 group-hover:text-green transition-colors">{title}</h3>
    <p class="text-xs text-body">{formattedDate}{displayReadTime && ` · ${displayReadTime}`}</p>
  </div>
</a>
```

---

### Task 13: BlogPreview section (on main page)

**Files:**
- Create: `src/components/BlogPreview.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Create BlogPreview**

```astro
---
// src/components/BlogPreview.astro
import { getCollection } from 'astro:content';
import BlogCard from './BlogCard.astro';

const posts = (await getCollection('blog'))
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
  .slice(0, 3);
---
{posts.length > 0 && (
  <section id="blog" class="max-w-4xl mx-auto px-6 py-16 border-t border-[var(--border)]">
    <div class="flex items-center justify-between mb-8">
      <p class="text-xs uppercase tracking-widest text-green font-semibold">Latest Posts</p>
      <a href="/blog" class="text-xs font-semibold text-green hover:opacity-75 transition-opacity">All posts →</a>
    </div>
    <div class="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {posts.map(post => (
        <BlogCard
          title={post.data.title}
          pubDate={post.data.pubDate}
          readTime={post.data.readTime}
          coverImage={post.data.coverImage}
          slug={post.slug}
        />
      ))}
    </div>
  </section>
)}
```

- [ ] **Step 2: Add BlogPreview to index.astro**

```astro
---
import Base from '../layouts/Base.astro';
import Hero from '../components/Hero.astro';
import About from '../components/About.astro';
import Skills from '../components/Skills.astro';
import Projects from '../components/Projects.astro';
import BlogPreview from '../components/BlogPreview.astro';
---
<Base>
  <Hero />
  <About />
  <Skills />
  <Projects />
  <BlogPreview />
</Base>
```

- [ ] **Step 3: Verify in browser** — Blog preview shows the sample post as a card with green gradient placeholder image, title, and date.

---

### Task 14: BlogPost layout

**Files:**
- Create: `src/layouts/BlogPost.astro`

- [ ] **Step 1: Create BlogPost layout**

```astro
---
// src/layouts/BlogPost.astro
import Base from './Base.astro';

interface Props {
  title: string;
  description: string;
  pubDate: Date;
  readTime?: string;
  coverImage?: string;
}

const { title, description, pubDate, readTime, coverImage } = Astro.props;
const formattedDate = pubDate.toLocaleDateString('en-US', {
  year: 'numeric', month: 'long', day: 'numeric',
});
---
<Base title={`${title} — Shreyash`} description={description}>
  <article class="max-w-2xl mx-auto px-6 py-16">
    <!-- Back link -->
    <a href="/blog" class="text-sm text-green font-semibold hover:opacity-75 transition-opacity mb-8 inline-block">
      ← All posts
    </a>
    <!-- Cover image (if provided and non-empty) -->
    {coverImage && coverImage.length > 0 && (
      <img
        src={coverImage}
        alt={title}
        class="w-full rounded-lg mb-10 object-cover max-h-72"
      />
    )}
    <!-- Header -->
    <header class="mb-10">
      <p class="text-xs text-body mb-3">
        {formattedDate}{readTime && ` · ${readTime}`}
      </p>
      <h1 class="text-3xl md:text-4xl font-extrabold text-heading leading-tight">{title}</h1>
    </header>
    <!-- Prose content -->
    <div class="prose prose-stone dark:prose-invert max-w-none
      prose-headings:font-extrabold prose-headings:text-heading
      prose-a:text-green prose-code:text-[var(--green-tag-text)]
      prose-pre:bg-[var(--bg-card)] prose-pre:border prose-pre:border-[var(--border)]">
      <slot />
    </div>
  </article>
</Base>
```

---

### Task 15: Blog listing page (/blog)

**Files:**
- Create: `src/pages/blog/index.astro`

- [ ] **Step 1: Create blog listing page**

```astro
---
// src/pages/blog/index.astro
import Base from '../../layouts/Base.astro';
import BlogCard from '../../components/BlogCard.astro';
import { getCollection } from 'astro:content';

const posts = (await getCollection('blog'))
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
---
<Base title="Writing — Shreyash" description="Thoughts on engineering, tools, and building software.">
  <div class="max-w-4xl mx-auto px-6 py-16">
    <h1 class="text-3xl font-extrabold text-heading mb-12">Writing</h1>
    <div class="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {posts.map(post => (
        <BlogCard
          title={post.data.title}
          pubDate={post.data.pubDate}
          readTime={post.data.readTime}
          coverImage={post.data.coverImage}
          slug={post.slug}
        />
      ))}
    </div>
    {posts.length === 0 && (
      <p class="text-body">No posts yet. Check back soon.</p>
    )}
  </div>
</Base>
```

- [ ] **Step 2: Verify /blog listing in browser**

```bash
npm run dev
```
Open `http://localhost:4321/blog` — expected: "Writing" heading, one post card (hello-world) visible with date and title.

---

### Task 16: Blog post page (/blog/[slug])

**Files:**
- Create: `src/pages/blog/[slug].astro`

- [ ] **Step 1: Create post page**

```astro
---
// src/pages/blog/[slug].astro
import { getCollection } from 'astro:content';
import BlogPost from '../../layouts/BlogPost.astro';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map(post => ({
    params: { slug: post.slug },
    props: { post },
  }));
}

const { post } = Astro.props;
const { Content } = await post.render();
---
<BlogPost
  title={post.data.title}
  description={post.data.description}
  pubDate={post.data.pubDate}
  readTime={post.data.readTime}
  coverImage={post.data.coverImage}
>
  <Content />
</BlogPost>
```

- [ ] **Step 2: Verify blog routes in browser**

```bash
npm run dev
```
- Visit `http://localhost:4321/blog` — post listing with card
- Visit `http://localhost:4321/blog/hello-world` — full post with prose, code block, back link

- [ ] **Step 3: Commit blog system**

```bash
git add src/ public/
git commit -m "feat: add blog system with content collections, BlogCard, listing and post pages"
```

---

## Chunk 5: Build & Verification

### Task 17: Production build check

**Files:**
- Modify: `astro.config.mjs` (add output mode)

- [ ] **Step 1: Set output to static in astro.config.mjs**

Ensure `astro.config.mjs` includes:
```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [tailwind(), mdx()],
  output: 'static',
});
```

- [ ] **Step 2: Run production build**

```bash
npm run build
```
Expected: `dist/` folder created, 0 errors, all pages generated (/, /blog, /blog/hello-world).

- [ ] **Step 3: Preview the production build**

```bash
npm run preview
```
Open `http://localhost:4321` — verify:
- [ ] All sections render on main page
- [ ] Dark mode toggle works and persists on reload (no flash)
- [ ] `/blog` listing shows post card
- [ ] `/blog/hello-world` shows full post with syntax-highlighted code block
- [ ] Nav scroll behavior works (background appears on scroll)
- [ ] `Download CV` link points to `/cv.pdf`
- [ ] `Contact` and `Get in touch` both open mail client

- [ ] **Step 4: Run type check**

```bash
npx astro check
```
Expected: 0 errors, 0 warnings.

- [ ] **Step 5: Commit final build config**

```bash
git add astro.config.mjs
git commit -m "chore: set static output for Vercel deployment"
```

---

### Task 18: Vercel deployment setup

**Files:**
- Create: `vercel.json`

- [ ] **Step 1: Create vercel.json**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "framework": "astro"
}
```

- [ ] **Step 2: Add .gitignore entries**

Ensure `.gitignore` includes:
```
dist/
.astro/
node_modules/
.vercel/
.superpowers/
```

- [ ] **Step 3: Final commit**

```bash
git add vercel.json .gitignore
git commit -m "chore: add Vercel deployment config"
```

---

## Content Placeholders to Replace During Implementation

Before going live, replace these in the codebase:
- `YOUR_EMAIL@example.com` — in `Nav.astro` and `Footer.astro`
- `YOUR_GITHUB` — in `Footer.astro` and `Projects.astro`
- `YOUR_LINKEDIN` — in `Footer.astro`
- `public/avatar.jpg` — replace with real photo
- `public/cv.pdf` — replace with real CV
- Bio text in `About.astro`
- Project entries in `Projects.astro`
- Skills lists in `Skills.astro`
- Hero tagline in `Hero.astro`
