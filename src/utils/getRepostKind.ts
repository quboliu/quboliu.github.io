import type { CollectionEntry } from "astro:content";
import type { ContentType } from "@/data/contentTypes";

// Keep existing fragment IDs stable when the displayed labels change.
export const REPOST_KINDS = {
  essays: { name: "文章与随笔", en: "Articles and Essays", label: "Article" },
  papers: { name: "论文", en: "Papers", label: "Paper" },
  books: { name: "书籍与章节", en: "Books and Chapters", label: "Book" },
  documentation: {
    name: "指南与参考",
    en: "Guides and References",
    label: "Guide",
  },
  talks: { name: "演讲与讲义", en: "Talks and Slides", label: "Talk" },
  discussions: { name: "社区讨论", en: "Discussions", label: "Discussion" },
} as const;

export type RepostKind = keyof typeof REPOST_KINDS;

const kindsByContentType: Record<ContentType, RepostKind | null> = {
  original: null,
  repost: "essays",
  "paper-translation": "papers",
  "docs-translation": "documentation",
  book: "books",
  talk: "talks",
  discussion: "discussions",
};

type PostWithData = Pick<CollectionEntry<"posts">, "data">;

const PAPER_TITLE = /^(?:论文阅读|论文翻译)(?:\s|[｜|：:]|$)/;
const DOCUMENTATION_TITLE = /^官方文档(?:\s|[｜|：:]|$)/;
const TALK_TITLE = /^技术演讲(?:\s|[｜|：:]|$)/;
const REPOST_TITLE =
  /^(?:转载(?:[｜|]|$)|译文(?:[｜|]|$)|官方博客(?:\s|[｜|：:]|$))/;

export function getRepostKind({ data }: PostWithData): RepostKind | null {
  const kind = kindsByContentType[data.contentType];
  if (kind && kind !== "essays") return kind;
  if (PAPER_TITLE.test(data.title)) return "papers";
  if (DOCUMENTATION_TITLE.test(data.title)) return "documentation";
  if (TALK_TITLE.test(data.title)) return "talks";
  return REPOST_TITLE.test(data.title) ? "essays" : kind;
}

export function isRepostPost(post: PostWithData) {
  return getRepostKind(post) !== null;
}

export function getPostEyebrow(post: PostWithData): string | null {
  const kind = getRepostKind(post);
  const parts: string[] = [];
  if (kind) parts.push(REPOST_KINDS[kind].label);
  if (post.data.bilingual) parts.push("Bilingual");
  return parts.length ? parts.join(" · ") : null;
}

export function getListTitle(title: string, bilingual = false): string {
  const separator = title.lastIndexOf("｜");
  if (separator <= 0) return title;
  const before = title.slice(0, separator).trim();
  const after = title.slice(separator + 1).trim();
  if (
    before &&
    /[a-zA-Z]/.test(before) &&
    (bilingual || !/\p{Script=Han}/u.test(before)) &&
    /\p{Script=Han}/u.test(after)
  ) {
    return before;
  }
  return title;
}
