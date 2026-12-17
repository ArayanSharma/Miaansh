export const MEDIA_TYPES = Object.freeze({ IMAGE: "image", DOCUMENT: "document" });

export const MEDIA_FOLDERS = Object.freeze({
  DOCUMENTS: "documents",
  GENERAL: "general",
  PAGES: "pages",
  BANNERS: "banners",
  SERVICES: "services",
  GALLERY: "gallery",
  BLOGS: "blogs",
  TESTIMONIALS: "testimonials",
  SETTINGS: "settings",
  PROFILE: "profile",
});

export const ALLOWED_IMAGE_TYPES = Object.freeze([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

export const MAX_DOCUMENT_SIZE = 5 * 1024 * 1024;
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
export const MAX_FILES_PER_UPLOAD = 5;
