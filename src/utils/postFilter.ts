import type { CollectionEntry } from "astro:content";
import config from "@/config";
import scalingBook from "@/data/scalingBook.json";

const bookChapterIds = new Set(
  scalingBook.chapters
    .filter(chapter => chapter.section > 0)
    .map(chapter => chapter.id)
);

/**
 * Determines whether a post can be rendered at its direct URL.
 *
 * - Excludes drafts always
 * - In production, excludes scheduled posts until `pubDatetime` minus the configured margin
 * - In dev, always shows non-draft posts to make authoring easier
 */
export function isPublishedPost({ data }: CollectionEntry<"posts">) {
  const isPublishTimePassed =
    Date.now() >
    new Date(data.pubDatetime).getTime() - config.posts.scheduledPostMargin;
  return !data.draft && (import.meta.env.DEV || isPublishTimePassed);
}

/** Book chapters are reached through the book entry and its table of contents. */
export function postFilter(post: CollectionEntry<"posts">) {
  return isPublishedPost(post) && !bookChapterIds.has(post.id);
}
