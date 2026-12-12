export const BANNER_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
});

export const BANNER_PLACEMENTS = Object.freeze({
  HOME_HERO: "home-hero",
  PROMOTIONAL: "promotional",
});

export const BANNER_STATUS_OPTIONS = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const BANNER_PLACEMENT_OPTIONS = [
  { label: "Home Hero", value: "home-hero" },
  { label: "Promotional", value: "promotional" },
];

export const BANNER_PLACEMENT_FILTERS = [
  { label: "All Placements", value: "all" },
  ...BANNER_PLACEMENT_OPTIONS,
];

export const BANNER_DEFAULT_VALUES = {
  name: "",
  placement: "home-hero",

  heading: "",
  subheading: "",
  description: "",

  desktopImage: null,
  mobileImage: null,
  foregroundImage: null,

  buttons: [],

  status: "inactive",
  order: 0,

  startDate: "",
  endDate: "",
};
