import { defineConfig, envField, svgoOptimizer } from "astro/config";
import githubLightHighContrast from "@shikijs/themes/github-light-high-contrast";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import remarkMath from "remark-math";
import rehypeCallouts from "rehype-callouts";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import config from "./astro-paper.config";
import rehypeBilingual from "./src/utils/rehypeBilingual.mjs";
import { englishPages } from "./src/integrations/englishPages";

export default defineConfig({
  site: config.site.url,
  integrations: [
    englishPages(),
    mdx(),
    sitemap({
      filter: page =>
        config.features?.showArchives !== false || !page.endsWith("/archives/"),
    }),
  ],
  i18n: {
    locales: ["zh-CN", "en"],
    defaultLocale: "zh-CN",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkMath,
        remarkToc,
        [remarkCollapse, { test: "Table of contents" }],
      ],
      rehypePlugins: [
        rehypeKatex,
        rehypeCallouts,
        [
          rehypeRaw,
          {
            passThrough: [
              "mdxjsEsm",
              "mdxFlowExpression",
              "mdxJsxFlowElement",
              "mdxJsxTextElement",
              "mdxTextExpression",
            ],
          },
        ],
        rehypeBilingual,
      ],
    }),
    shikiConfig: {
      themes: {
        light: {
          ...githubLightHighContrast,
          // Keep comments readable on both plain and tinted code backgrounds.
          colorReplacements: { "#66707b": "#46515f" },
        },
        dark: "github-dark-high-contrast",
      },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_GISCUS_REPO_ID: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_GISCUS_CATEGORY_ID: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_UMAMI_SCRIPT_URL: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_UMAMI_WEBSITE_ID: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_UMAMI_SHARE_URL: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
