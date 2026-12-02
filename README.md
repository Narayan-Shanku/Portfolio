# narayanshanku.com

Personal site and technical journal of Narayan Shanku, AI Engineer / Forward Deployed Engineer.

**Stack:** Astro 7 · Tailwind CSS v4 · MDX content collections · Shiki · RSS · sitemap · `llms.txt` · View Transitions · GitHub Actions → GitHub Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
```

## Edit the site

Almost everything personal lives in **`src/data/site.ts`**: hero copy, the "approach" loop, projects, toolbox, experience and links. Add new AI projects at the top of `projects` with `category: "AI"`.

## Write a journal entry

```bash
npm run new -- "What I learned wiring MCP into a CRM" til
```

This creates `src/content/journal/<slug>.mdx` with `draft: true`. Drafts show in `npm run dev` but are not published. Flip to `draft: false` and push to `main`.

Frontmatter:

| Field | Notes |
| --- | --- |
| `title`, `description` | Required |
| `date` / `updated` | `YYYY-MM-DD` |
| `kind` | `log` (build log), `til`, `essay`, `build` (project write-up) |
| `tags` | lowercase, kebab-case; each tag gets its own page |
| `draft` | `true` hides it in production |

Markdown and MDX both work: code blocks are syntax-highlighted (light + dark), tables, quotes, and `##` headings feed the "On this page" sidebar.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The custom domain is kept in `public/CNAME`.

> `package.json` pins a few `@babel/*` versions in `overrides` to work around a registry lag at install time. Safe to remove later.
