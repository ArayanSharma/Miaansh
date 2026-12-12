export const APP_CONFIG = Object.freeze({
  NAME:
    import.meta.env.VITE_APP_NAME ||
    "Miaansh Aviation Admin",

  API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5000/api/v1",

  DEFAULT_PAGE: 1,

  DEFAULT_PAGE_SIZE: 20,

  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],

  MAX_IMAGE_SIZE: 5 * 1024 * 1024,

  ALLOWED_IMAGE_TYPES: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
  ],

  DEBOUNCE_DELAY: 400,

  API_TIMEOUT: 30000,
});
