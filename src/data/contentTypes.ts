export const CONTENT_TYPE_SLUGS = [
  "original",
  "repost",
  "paper-translation",
  "docs-translation",
  "book",
  "talk",
  "discussion",
] as const;

export type ContentType = (typeof CONTENT_TYPE_SLUGS)[number];
