import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"journal">;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("journal", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body = ""): number {
  const words = body.replace(/```[\s\S]*?```/g, " code ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

export const kindLabel: Record<Post["data"]["kind"], string> = {
  log: "Build log",
  til: "TIL",
  essay: "Essay",
  build: "Project",
};

export function allTags(posts: Post[]): [string, number][] {
  const m = new Map<string, number>();
  posts.forEach((p) => p.data.tags.forEach((t) => m.set(t, (m.get(t) ?? 0) + 1)));
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function seriesOf(posts: Post[], name?: string): Post[] {
  if (!name) return [];
  return posts.filter((p) => p.data.series === name).sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
}
