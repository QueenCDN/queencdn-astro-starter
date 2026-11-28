# queencdn-astro-starter

A universal starter for fast, SEO-ready websites on **Astro + Tailwind CSS**, deployed to **Netlify**.
No design inside: only the foundation every site needs, so each project can start from the content and design.

## What's Inside

- ⚡ **Astro 7**, static output, TypeScript strict
- 🎨 **Tailwind CSS v4** with design tokens in one place
- 🔎 **SEO component**: title template, description, canonical, robots, Open Graph, Twitter cards
- 🧩 **schema.org JSON-LD**: business (any type), website, breadcrumbs, FAQ, services
- 🗺 **Sitemap** (`@astrojs/sitemap`) and auto-generated **robots.txt**
- 📨 **Netlify Forms** wrapper with spam honeypot and `/thanks` page
- 🚀 **netlify.toml** with build settings, security headers and asset caching
- ♿ Accessibility basics: skip link, focus styles, reduced motion
- 🤖 **CLAUDE.md** with project rules for AI assistants

## Usage

1. On GitHub: **Settings → Template repository** (once).
2. For a new site: **Use this template → Create a new repository**.
3. Clone it and install:

```bash
npm install
npm run dev
```

4. Follow the "Starting a New Site" checklist in [`CLAUDE.md`](./CLAUDE.md).
5. Put the project brief in `docs/prompt.md` and design rules in `docs/design.md`.

## Deploy to Netlify

1. **Add new site → Import from GitHub**, pick the repository.
2. Netlify reads `netlify.toml` automatically (build: `npm run build`, publish: `dist`).
3. After the first deploy, put the real URL into `site.url` in `src/config/site.ts`.
4. Forms appear in **Netlify → Forms** after the first submission.

## Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Type check and build to `dist/` |
| `npm run preview` | Preview the build locally |
| `npm run check` | Type check only |

## Author

**queencdn**
