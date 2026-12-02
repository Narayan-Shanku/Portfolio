import type { APIContext } from "astro";
import { getPosts, kindLabel, type Post } from "../../lib/journal";
import { renderOg } from "../../lib/og";

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({ props }: APIContext) {
  const { post } = props as { post: Post };
  const png = await renderOg({
    kicker: `Journal · ${kindLabel[post.data.kind]}`,
    title: post.data.title,
    footer: "Narayan Shanku · narayanshanku.com",
  });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
