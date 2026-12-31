import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts" | "externalPosts">;

export async function getPosts() {
  const [posts, externalPosts] = await Promise.all([
    getCollection("posts"),
    getCollection("externalPosts"),
  ]);

  return [...posts, ...externalPosts].toSorted(
    (a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt) || a.id.localeCompare(b.id),
  );
}
