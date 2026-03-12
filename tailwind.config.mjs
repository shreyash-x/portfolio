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
