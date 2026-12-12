export const BLOG_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const BLOG_CATEGORY_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
});

export const BLOG_SORT_OPTIONS = Object.freeze({
  NEWEST: "newest",
  OLDEST: "oldest",
  TITLE: "title",
  ORDER: "order",
});

export const BLOG_LIMITS = Object.freeze({
  MAX_TITLE: 200,
  MAX_SLUG: 200,
  MAX_EXCERPT: 500,
  MAX_CONTENT: 200000,
  MAX_TAGS: 15,
  MAX_ORDER: 10000,
  MAX_PAGE_LIMIT: 100,
  WORDS_PER_MINUTE: 200,
});

export const RESERVED_BLOG_SLUGS = Object.freeze([
  "categories",
  "featured",
  "search",
  "all",
]);

export const RESERVED_CATEGORY_SLUGS = Object.freeze([
  "all",
]);
