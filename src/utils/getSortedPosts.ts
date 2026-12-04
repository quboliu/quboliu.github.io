import type { CollectionEntry } from "astro:content";
import { isPublishedPost, postFilter } from "./postFilter";

/**
 * Returns posts that are eligible to be shown to users, sorted by
 * `pubDatetime` descending, so list order always matches the displayed date.
 *
 * Listings omit individual book chapters. Article routes include them.
 */
export function getSortedPosts(
  posts: CollectionEntry<"posts">[],
  { includeBookChapters = false } = {}
) {
  return posts
    .filter(includeBookChapters ? isPublishedPost : postFilter)
    .sort(
      (a, b) =>
        Math.floor(new Date(b.data.pubDatetime).getTime() / 1000) -
        Math.floor(new Date(a.data.pubDatetime).getTime() / 1000)
    );
}
