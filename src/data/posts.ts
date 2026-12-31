import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts" | "externalPosts">;

export async function getPosts() {
  const posts = await getCollection("posts");
  return posts.toSorted(
    (a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt) || a.id.localeCompare(b.id),
  );
}
