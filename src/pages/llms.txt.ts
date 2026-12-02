import { url } from "../lib/url";
import type { APIContext } from "astro";
import { getPosts } from "../lib/journal";
import { site, hero, projects, toolbox, socials } from "../data/site";

// A plain-text summary of the site for LLM agents and crawlers (https://llmstxt.org).
export async function GET(context: APIContext) {
  const base = new URL(url("/"), context.site).toString().replace(/\/$/, "");
  const posts = await getPosts();
  const body = `# ${site.name}

> ${site.role}. ${hero.lede}

## Contact
${socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}
- Résumé: ${base}${site.resume}

## Projects
${projects.map((p) => `- ${p.title} (${p.category}): ${p.summary} Stack: ${p.stack.join(", ")}.`).join("\n")}

## Skills
${toolbox.map((g) => `- ${g.group}: ${g.items.join(", ")}`).join("\n")}

## Journal
${posts.map((p) => `- [${p.data.title}](${base}/journal/${p.id}/): ${p.data.description}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
