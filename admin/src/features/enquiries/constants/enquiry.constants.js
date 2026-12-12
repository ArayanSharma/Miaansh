export const ENQUIRY_STATUS = Object.freeze({
  NEW: "new",
  IN_REVIEW: "in-review",
  CONTACTED: "contacted",
  QUOTED: "quoted",
  CONVERTED: "converted",
  CLOSED: "closed",
});

export const ENQUIRY_STATUS_OPTIONS = [
  { label: "New", value: "new" },
  { label: "In Review", value: "in-review" },
  { label: "Contacted", value: "contacted" },
  { label: "Quoted", value: "quoted" },
  { label: "Converted", value: "converted" },
  { label: "Closed", value: "closed" },
];

export const ENQUIRY_SOURCE_OPTIONS = [
  { label: "All Sources", value: "all" },
  { label: "Homepage", value: "home" },
  { label: "Service Page", value: "service" },
  { label: "Request a Charter", value: "request-charter" },
  { label: "Contact Page", value: "contact" },
];

export const ENQUIRY_READ_OPTIONS = [
  { label: "All Enquiries", value: "all" },
  { label: "Unread", value: "false" },
  { label: "Read", value: "true" },
];

export const ENQUIRY_ARCHIVE_OPTIONS = [
  { label: "Inbox", value: "false" },
  { label: "Archived", value: "true" },
];

export const ENQUIRY_SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
];

export const ENQUIRY_DEFAULT_FILTERS = {
  search: "",
  status: "all",
  service: "all",
  source: "all",
  isRead: "all",
  isArchived: "false",
  fromDate: "",
  toDate: "",
  sort: "newest",
};
