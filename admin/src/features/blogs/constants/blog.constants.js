export const BLOG_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const BLOG_STATUS_OPTIONS = [
  { label: "All Status", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Published", value: "published" },
];

export const BLOG_FEATURED_OPTIONS = [
  { label: "All Blogs", value: "all" },
  { label: "Featured", value: "true" },
  { label: "Not Featured", value: "false" },
];

export const RESERVED_BLOG_SLUGS = Object.freeze([
  "categories",
  "featured",
  "search",
  "all",
]);

export const BLOG_DEFAULT_VALUES = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  featuredImage: null,
  thumbnail: null,
  category: "",
  author: {
    name: "Miaansh Aviation",
    designation: "",
    avatar: null,
  },
  tags: [],
  isFeatured: false,
  order: 0,
  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: [],
    ogImage: null,
    noIndex: false,
  },
};
