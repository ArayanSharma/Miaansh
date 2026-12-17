export const ROUTES = Object.freeze({
  HOME: "/",

  ABOUT: "/about-us",

  SERVICES: "/services",

  SERVICE_DETAILS: "/services/:slug",

  GALLERY: "/gallery",

  BLOGS: "/blogs",

  BLOG_DETAILS: "/blogs/:slug",

  CONTACT: "/contact-us",

  REQUEST_CHARTER: "/request-charter",

  PRIVACY_POLICY: "/privacy-policy",

  TERMS_AND_CONDITIONS: "/terms-and-conditions",

  NOT_FOUND: "*",
});

export const getServicePath = (slug) =>
  `/services/${encodeURIComponent(slug)}`;

export function serviceEnquiryPath(href, slug) {
  return slug && href === ROUTES.REQUEST_CHARTER
    ? href + "?service=" + encodeURIComponent(slug)
    : href;
}

export const getBlogPath = (slug) =>
  `/blogs/${encodeURIComponent(slug)}`;
