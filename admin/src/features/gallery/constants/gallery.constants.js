export const GALLERY_ICON_KEYS = ["Helicopter", "Plane", "Heart", "Flower2", "TrendingUp", "Map"];

export const GALLERY_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
});

export const GALLERY_STATUS_OPTIONS = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const GALLERY_FEATURED_OPTIONS = [
  { label: "All Images", value: "all" },
  { label: "Featured", value: "true" },
  { label: "Not Featured", value: "false" },
];

export const GALLERY_DEFAULT_VALUES = {
  title: "",
  description: "",
  image: null,
  category: "",
  altText: "",
  location: "",
  eventDate: "",
  status: "inactive",
  isFeatured: false,
  order: 0,
};

export const CATEGORY_DEFAULT_VALUES = {
  name: "",
  slug: "",
  description: "",
  coverImage: null,
  icon: null,
  status: "active",
  order: 0,
};
