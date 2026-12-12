export const ENQUIRY_STATUS = Object.freeze({
  NEW: "new",
  IN_REVIEW: "in-review",
  CONTACTED: "contacted",
  QUOTED: "quoted",
  CONVERTED: "converted",
  CLOSED: "closed",
});

export const ENQUIRY_SOURCE = Object.freeze({
  HOME: "home",
  SERVICE: "service",
  REQUEST_CHARTER: "request-charter",
  CONTACT: "contact",
});

export const TRIP_TYPE = Object.freeze({
  ONE_WAY: "one-way",
  ROUND_TRIP: "round-trip",
  MULTI_CITY: "multi-city",
  NOT_DECIDED: "not-decided",
});

export const ENQUIRY_SORT_OPTIONS = Object.freeze({
  NEWEST: "newest",
  OLDEST: "oldest",
  TRAVEL_DATE: "travel-date",
});

export const ENQUIRY_LIMITS = Object.freeze({
  MAX_NAME: 150,
  MAX_EMAIL: 254,
  MAX_LOCATION: 200,
  MAX_MESSAGE: 5000,
  MAX_NOTE: 2000,
  MAX_NOTES: 100,
  MAX_HISTORY: 200,
  MAX_PASSENGERS: 500,
  MAX_PAGE_LIMIT: 100,
  MAX_EXPORT_RECORDS: 5000,
});
