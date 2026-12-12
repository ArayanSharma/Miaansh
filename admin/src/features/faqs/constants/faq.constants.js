export const FAQ_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
});

export const FAQ_SCOPE = Object.freeze({
  GENERAL: "general",
  SERVICE: "service",
});

export const FAQ_STATUS_OPTIONS = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const FAQ_SCOPE_OPTIONS = [
  { label: "All Scopes", value: "all" },
  { label: "General", value: "general" },
  { label: "Service Specific", value: "service" },
];

export const FAQ_FEATURED_OPTIONS = [
  { label: "All FAQs", value: "all" },
  { label: "Featured", value: "true" },
  { label: "Not Featured", value: "false" },
];

export const FAQ_DEFAULT_VALUES = {
  question: "",
  answer: "",
  scope: "general",
  service: null,
  status: "active",
  isFeatured: false,
  order: 0,
};
