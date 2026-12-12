export const CONTENT_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const ACTIVE_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
});

export const CONTACT_STATUS = Object.freeze({
  NEW: "new",
  IN_REVIEW: "in-review",
  RESPONDED: "responded",
  CLOSED: "closed",
});

export const BOOLEAN_FILTER_OPTIONS = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Yes",
    value: "true",
  },
  {
    label: "No",
    value: "false",
  },
];
