// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // On GitHub Pages the deploy workflow passes the real origin and base path
  // (e.g. https://narayan-shanku.github.io + /Portfolio). With a custom domain
  // connected, the base path is empty and the site is served from the root.
  site: process.env.SITE_URL || "https://narayanshanku.com",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark-dimmed" },
      defaultColor: false,
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
