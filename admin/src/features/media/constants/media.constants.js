export const MEDIA_FOLDERS = [
  { label: "General", value: "general" },
  { label: "Pages", value: "pages" },
  { label: "Banners", value: "banners" },
  { label: "Services", value: "services" },
  { label: "Gallery", value: "gallery" },
  { label: "Blogs", value: "blogs" },
  { label: "Testimonials", value: "testimonials" },
  { label: "Settings", value: "settings" },
  { label: "Profile", value: "profile" },
];

export const MEDIA_FOLDER_FILTERS = [
  { label: "All Folders", value: "all" },
  ...MEDIA_FOLDERS,
];

export const MEDIA_SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Largest First", value: "largest" },
  { label: "Smallest First", value: "smallest" },
];

export const MEDIA_CONFIG = Object.freeze({
  MAX_FILE_SIZE: 5 * 1024 * 1024,

  MAX_FILES: 5,

  ALLOWED_TYPES: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
  ],

  ACCEPT: "image/jpeg,image/png,image/webp,image/avif",

  DEFAULT_FOLDER: "general",

  DEFAULT_VIEW: "grid",

  UPLOAD_TIMEOUT: 120000,
});
