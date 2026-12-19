import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Home",
    posts: "Posts",
    jottings: "Jottings",
    reposts: "Reposts",
    stacks: "Stacks",
    areas: "Areas",
    tags: "Tags",
    paparazzi: "Paparazzi",
    about: "About",
    archives: "Archives",
    search: "Search",
  },
  post: {
    publishedAt: "Published at",
    updatedAt: "Updated",
    sharePostIntro: "Share this post:",
    sharePostOn: "Share this post on {{platform}}",
    sharePostViaEmail: "Share this post via email",
    tagLabel: "Tags",
    areaLabel: "Area",
    backToTop: "Back to top",
    goBack: "Go back",
    editPage: "Edit page",
    previousPost: "Previous Post",
    nextPost: "Next Post",
  },
  pagination: {
    prev: "Prev",
    next: "Next",
    page: "Page",
  },
  views: {
    all: "All",
    timeline: "Timeline",
    areas: "Areas",
    categories: "Categories",
    tags: "Tags",
    types: "Types",
    value: "Signal",
    llm: "Blend",
    navigationLabel: "Post views",
    loading: "Loading more posts…",
    loadMore: "Load more",
    end: "You’ve reached the end.",
    error: "Unable to load more posts. Try again.",
  },
  home: {
    socialLinks: "Social Links",
    featured: "Featured",
    recentPosts: "Recent Posts",
    allPosts: "All Posts",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "Tag",
    tagDesc: "All the articles with the tag",

    tagsTitle: "Tags",
    tagsDesc: "All the tags used in posts.",

    postsTitle: "Posts",
    postsDesc: "All the articles I've posted.",

    repostsTitle: "Reposts",
    repostsDesc: "Reprints and Bilingual Translations",
    repostAreasDesc:
      "Browse reposts by primary subject. Each work appears in one area.",
    repostTagsDesc: "Browse reposts by tag.",
    repostTypesDesc: "Browse reposts by the format of the original work.",

    stacksTitle: "Stacks",
    stacksDesc:
      "Structured extended abstracts of books worth reading — click any card to read in place, updated continuously.",
    stacksCategoriesDesc:
      "Books worth reading, organized by subject — click any card to read in place.",

    areasTitle: "Areas",
    areasDesc: "Browse posts by their primary subject area.",

    archivesTitle: "Archives",
    archivesDesc: "All the articles I've archived.",

    searchTitle: "Search",
    searchDesc: "Search any article ...",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    searchPlaceholder: "Search posts...",
    noResults: "No results found",
    goToPreviousPage: "Go to previous page",
    goToNextPage: "Go to next page",
  },
  notFound: {
    title: "404 Not Found",
    message: "Page Not Found",
    goHome: "Go back home",
  },
} satisfies UIStrings;
