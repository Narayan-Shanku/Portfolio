// Usage: npm run new -- "My post title" [kind]   (kind: log | til | essay | build)
import { writeFileSync, existsSync } from "node:fs";

const [title, kind = "log"] = process.argv.slice(2);
if (!title) {
  console.error('Usage: npm run new -- "My post title" [log|til|essay|build]');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const file = `src/content/journal/${slug}.mdx`;
if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  file,
  `---
title: "${title.replace(/"/g, '\\"')}"
description: "One sentence on what this entry is about."
date: ${today}
kind: ${kind}
tags: []
draft: true
---

Start writing here. Set \`draft: false\` when it's ready to publish.
`,
);
console.log(`Created ${file}`);
