import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";
import { AREA_SLUGS } from "@/data/areas";
import { CONTENT_TYPE_SLUGS } from "@/data/contentTypes";
import { PAPARAZZI_SECTION_SLUGS } from "@/data/paparazziSections";
import { PAPARAZZI_TIER_SLUGS } from "@/data/paparazziTiers";
import { STACK_CATEGORY_SLUGS } from "@/data/stackCategories";

export const BLOG_PATH = "src/content/posts";
export const STACKS_PATH = "src/content/stacks";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      lang: z.string().optional(),
      bilingual: z.boolean().default(false),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      contentType: z.enum(CONTENT_TYPE_SLUGS).default("original"),
      area: z.enum(AREA_SLUGS),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    subjectName: z.string().optional(),
    paparazziSection: z.enum(PAPARAZZI_SECTION_SLUGS).default("people"),
    paparazziArea: z.enum(AREA_SLUGS).optional(),
    logo: z.string().optional(),
    logoSource: z.url().optional(),
    paparazziTier: z.enum(PAPARAZZI_TIER_SLUGS).optional(),
    avatarCandidates: z
      .array(
        z.object({
          url: z.url(),
          source: z.string(),
          profileUrl: z.url().optional(),
        })
      )
      .default([]),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

const jottings = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/jottings" }),
  schema: z.object({
    pubDatetime: z.date(),
    title: z.string().optional(),
    lang: z.string().optional(),
  }),
});

const englishEdition = z.object({
  title: z.string().min(1),
  sourceDigest: z.string().regex(/^[a-f0-9]{64}$/),
});

const englishPosts = defineCollection({
  loader: glob({
    pattern: "**/_en.{md,mdx}",
    base: BLOG_PATH,
    generateId: ({ entry }) => entry.split("/").slice(0, -1).join("/"),
  }),
  schema: englishEdition.extend({ description: z.string().min(1) }),
});

const englishJottings = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/jottings-en" }),
  schema: englishEdition.partial({ title: true }),
});

const stacks = defineCollection({
  loader: glob({
    pattern: "**/index.md",
    base: `./${STACKS_PATH}`,
    generateId: ({ entry }) => entry.split("/").slice(0, -1).join("/"),
  }),
  schema: ({ image }) =>
    z.object({
      workId: z.string().min(1),
      title: z.string().min(1),
      titleZh: z.string().optional(),
      subtitle: z.string().optional(),
      authors: z.array(z.string().min(1)).min(1),
      publisher: z.string().optional(),
      year: z.number().int().optional(),
      edition: z.string().optional(),
      category: z.enum(STACK_CATEGORY_SLUGS),
      addedDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      cover: image().optional(),
      oneLiner: z.string().min(8).max(180),
      prerequisites: z.string().optional(),
      readingApproach: z.string().optional(),
      tags: z.array(z.string()).default([]),
      officialUrl: z.url().optional(),
      relatedPosts: z.array(z.string()).default([]),
      draft: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

const englishStacks = defineCollection({
  loader: glob({
    pattern: "**/_en.md",
    base: `./${STACKS_PATH}`,
    generateId: ({ entry }) => entry.split("/").slice(0, -1).join("/"),
  }),
  schema: englishEdition.extend({
    subtitle: z.string().optional(),
    oneLiner: z.string().min(8).max(240),
    prerequisites: z.string().optional(),
    readingApproach: z.string().optional(),
  }),
});

export const collections = {
  posts,
  pages,
  jottings,
  englishPosts,
  englishJottings,
  stacks,
  englishStacks,
};
