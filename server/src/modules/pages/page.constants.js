export const PAGE_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const PAGE_KEYS = Object.freeze({
  HOME: "home",
  ABOUT: "about",
  SERVICES: "services",
  GALLERY: "gallery",
  BLOGS: "blogs",
  CONTACT: "contact",
  REQUEST_CHARTER: "request-charter",
});

export const DEFAULT_PAGES = [
  { pageKey: PAGE_KEYS.HOME, title: "Home", slug: "home", order: 1 },
  { pageKey: PAGE_KEYS.ABOUT, title: "About Us", slug: "about-us", order: 2 },
  { pageKey: PAGE_KEYS.SERVICES, title: "Our Services", slug: "services", order: 3 },
  { pageKey: PAGE_KEYS.GALLERY, title: "Gallery", slug: "gallery", order: 4 },
  { pageKey: PAGE_KEYS.BLOGS, title: "Blogs", slug: "blogs", order: 5 },
  { pageKey: PAGE_KEYS.CONTACT, title: "Contact Us", slug: "contact-us", order: 6 },
  { pageKey: PAGE_KEYS.REQUEST_CHARTER, title: "Request a Charter", slug: "request-charter", order: 7 },
];
