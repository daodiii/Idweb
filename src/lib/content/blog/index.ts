import type { BlogPost } from "@/types";
import { NEWS_POSTS } from "./nyheter/generated";

/** Hand-written guides, newest first. The first 15 (January to March 2026) were removed on 2026-12-11. */
const GUIDES: BlogPost[] = [];

/** Guides plus approved news posts from ./nyheter, newest first. The sort is stable, so same-day guides keep their order. */
export const BLOG_POSTS: BlogPost[] = [...NEWS_POSTS, ...GUIDES].sort((a, b) =>
  b.publishedDate.localeCompare(a.publishedDate),
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}
