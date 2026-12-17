export const SERVICE_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const SERVICE_STATUS_OPTIONS = [
  { label: "All Status", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Published", value: "published" },
];

export const SERVICE_TABS = [
  { value: "general", label: "General" },
  { value: "banner", label: "Hero Banner" },
  { value: "overview", label: "Overview" },
  { value: "highlights", label: "Key Highlights" },
  { value: "options", label: "Service Options" },
  { value: "process", label: "How It Works" },
  { value: "faqSettings", label: "FAQs" },
  { value: "applications", label: "Applications" },
  { value: "benefits", label: "Benefits" },
  { value: "gallery", label: "Gallery" },
  { value: "cta", label: "CTA" },
  { value: "related", label: "Related Services" },
  { value: "seo", label: "SEO" },
  { value: "publishing", label: "Publishing" },
];

export const SERVICE_DEFAULT_VALUES = {
  title: "",
  slug: "",
  shortDescription: "",
  thumbnail: null,

  banner: {
    heading: "",
    subheading: "",
    description: "",
    image: null,
    mobileImage: null,
    buttons: [],
    isVisible: false,
  },

  overview: {
    heading: "",
    description: "",
    image: null,
    label: "Our Service",
    secondaryImage: null,
    isVisible: false,
  },

  highlights: { heading: "", description: "", items: [], isVisible: false },
  options: { heading: "", description: "", items: [], isVisible: false },
  process: { heading: "", description: "", items: [], isVisible: false },
  faqSettings: {
    heading: "Frequently Asked Questions",
    description: "",
    isVisible: true,
    openFirst: true,
    includeGeneral: false,
  },

  applications: {
    heading: "",
    description: "",
    items: [],
    isVisible: false,
  },

  benefits: {
    heading: "",
    description: "",
    items: [],
    isVisible: false,
  },

  gallery: {
    heading: "",
    images: [],
    isVisible: false,
  },

  cta: {
    heading: "",
    description: "",
    mobileImage: null,
    backgroundImage: null,
    buttons: [],
    isVisible: false,
  },

  relatedServices: [],

  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: [],
    ogImage: null,
    noIndex: false,
  },

  status: "draft",
  isFeatured: false,
  order: 0,
};
