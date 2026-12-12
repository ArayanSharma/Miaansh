export const APP_CONFIG = Object.freeze({
  NAME:
    import.meta.env.VITE_APP_NAME ||
    "Miaansh Aviation",

  API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5000/api/v1",

  SITE_URL:
    import.meta.env.VITE_SITE_URL ||
    "http://localhost:5173",

  API_TIMEOUT: 30000,

  DEFAULT_PAGE: 1,

  DEFAULT_PAGE_SIZE: 12,

  DEBOUNCE_DELAY: 400,

  DEFAULT_LANGUAGE: "en",

  DEFAULT_TIMEZONE: "Asia/Kolkata",
});
