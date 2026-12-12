export const CONTACT_STATUS = Object.freeze({
  NEW: "new",
  IN_REVIEW: "in-review",
  RESPONDED: "responded",
  CLOSED: "closed",
});

export const CONTACT_STATUS_OPTIONS = [
  { label: "New", value: "new" },
  { label: "In Review", value: "in-review" },
  { label: "Responded", value: "responded" },
  { label: "Closed", value: "closed" },
];

export const CONTACT_SOURCE_OPTIONS = [
  { label: "All Sources", value: "all" },
  { label: "Contact Page", value: "contact" },
  { label: "Homepage", value: "home" },
  { label: "Other", value: "other" },
];

export const CONTACT_READ_OPTIONS = [
  { label: "All Messages", value: "all" },
  { label: "Unread", value: "false" },
  { label: "Read", value: "true" },
];

export const CONTACT_ARCHIVE_OPTIONS = [
  { label: "Inbox", value: "false" },
  { label: "Archived", value: "true" },
];

export const CONTACT_SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
];

export const CONTACT_DEFAULT_FILTERS = {
  search: "",
  status: "all",
  source: "all",
  isRead: "all",
  isArchived: "false",
  fromDate: "",
  toDate: "",
  sort: "newest",
};
