import { url } from "../lib/url";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "../lib/journal";
import { site } from "../data/site";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} · Journal`,
    description: "Build logs, TILs and essays on AI engineering and forward deployed work.",
    site: new URL(url("/"), context.site),
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: url(`/journal/${p.id}/`),
      categories: p.data.tags,
    })),
  });
}
