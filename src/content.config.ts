import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const journal = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/journal" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // log = build log / progress note, til = today-I-learned, essay = longer opinion, build = project write-up
    kind: z.enum(["log", "til", "essay", "build"]).default("log"),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Posts sharing the same series name are linked together, ordered by date.
    series: z.string().optional(),
  }),
});

export const collections = { journal };
