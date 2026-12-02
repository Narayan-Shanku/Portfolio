# narayanshanku.com

Personal site and technical journal of Narayan Shanku, AI Engineer / Forward Deployed Engineer.

**Stack:** Astro 7 · Tailwind CSS v4 · MDX content collections · Shiki · Pagefind (full-text search) · Satori (per-post social images) · RSS · sitemap · `llms.txt` · View Transitions · GitHub Actions → GitHub Pages.

**Pages:** `/` · `/journal` · `/now` · `/resume` · `/rss.xml` · `/llms.txt`. Press **⌘K / Ctrl K** (or `/`) anywhere to search.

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
| `series` | optional; posts with the same series name get a "Part N of M" box linking them |

In `.mdx` posts you can use callouts without importing anything:

```mdx
<Callout type="tip" title="Optional title">Body text</Callout>
```

`type` is `note`, `tip` or `warning`. Each post automatically gets its own social preview image at `/og/<slug>.png`.

Markdown and MDX both work: code blocks are syntax-highlighted (light + dark), tables, quotes, and `##` headings feed the "On this page" sidebar.

## Keeping it current

- `/now`: edit `now` in `src/data/site.ts` every month or so.
- `/resume`: built from the same data file. "Print this page" gives a clean printable version; "Download PDF" serves `public/images/my-cv.pdf`.

## Quality checks

`.github/workflows/quality.yml` runs on every pull request and push to `main`: build, internal link check (fails on broken links), external link check (report only), and Lighthouse with minimum scores of 95 for accessibility and SEO (`lighthouserc.json`).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The custom domain is kept in `public/CNAME`.

> `package.json` pins a few `@babel/*` versions in `overrides` to work around a registry lag at install time. Safe to remove later.
