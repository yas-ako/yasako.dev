import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const postFields = {
  title: z.string(),
  publishedAt: z.iso.date(),
  description: z.string(),
};

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "**/*.{md,mdx}" }),
  schema: z.object(postFields),
});

const externalPosts = defineCollection({
  loader: file("src/content/external-posts.json"),
  schema: z.object({
    ...postFields,
    url: z.httpUrl(),
    source: z.string().optional(),
  }),
});

export const collections = { posts, externalPosts };
