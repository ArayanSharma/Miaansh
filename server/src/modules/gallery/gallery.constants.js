export const GALLERY_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
});

export const GALLERY_SORT_OPTIONS = Object.freeze({
  ORDER: "order",
  NEWEST: "newest",
  OLDEST: "oldest",
  TITLE: "title",
});

export const GALLERY_LIMITS = Object.freeze({
  MAX_ORDER: 10000,
  MAX_BULK_ITEMS: 20,
  MAX_PAGE_LIMIT: 100,
});

export const ALLOWED_GALLERY_ICONS = Object.freeze([
  "Helicopter", "Plane", "Heart", "Flower2", "TrendingUp", "Map",
]);

export const DEFAULT_GALLERY_CATEGORIES = [
  { categoryKey: "helicopters", name: "Helicopters", slug: "helicopters", icon: "Helicopter", order: 10 },
  { categoryKey: "aircraft", name: "Aircraft", slug: "aircraft", icon: "Plane", order: 20 },
  { categoryKey: "weddings", name: "Weddings", slug: "weddings", icon: "Heart", order: 30 },
  { categoryKey: "flower-dropping", name: "Flower Dropping", slug: "flower-dropping", icon: "Flower2", order: 40 },
  { categoryKey: "joy-rides", name: "Joy Rides", slug: "joy-rides", icon: "TrendingUp", order: 50 },
  { categoryKey: "aerial-surveys", name: "Aerial Surveys", slug: "aerial-surveys", icon: "Map", order: 60 },
];
