export const PAGE_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const PAGE_STATUS_OPTIONS = [
  { label: "All Status", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Published", value: "published" },
];

export const PAGE_KEYS = Object.freeze({
  HOME: "home",
  ABOUT: "about",
  SERVICES: "services",
  GALLERY: "gallery",
  BLOGS: "blogs",
  CONTACT: "contact",
  REQUEST_CHARTER: "request-charter",
});

export const PAGE_FORM_TABS = [
  { label: "General", value: "general" },
  { label: "Banner", value: "banner" },
  { label: "SEO Settings", value: "seo" },
];

export const DEFAULT_PAGE_VALUES = {
  title: "",
  slug: "",
  description: "",
  order: 1,
  showInNavigation: true,

  banner: {
    heading: "",
    subheading: "",
    image: null,
    isVisible: false,
  },

  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: [],
    ogImage: null,
    noIndex: false,
  },
};
