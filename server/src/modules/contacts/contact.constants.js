export const CONTACT_STATUS = Object.freeze({
  NEW: "new",
  IN_REVIEW: "in-review",
  RESPONDED: "responded",
  CLOSED: "closed",
});

export const CONTACT_SOURCE = Object.freeze({
  CONTACT: "contact",
  HOME: "home",
  OTHER: "other",
});

export const CONTACT_SORT_OPTIONS = Object.freeze({
  NEWEST: "newest",
  OLDEST: "oldest",
});

export const CONTACT_LIMITS = Object.freeze({
  MAX_NAME: 150,
  MAX_EMAIL: 254,
  MAX_SUBJECT: 200,
  MAX_MESSAGE: 5000,
  MAX_NOTE: 2000,
  MAX_NOTES: 100,
  MAX_HISTORY: 200,
  MAX_PAGE_LIMIT: 100,
  MAX_EXPORT_RECORDS: 5000,
});
