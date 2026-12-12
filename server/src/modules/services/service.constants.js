export const SERVICE_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const SERVICE_SORT_OPTIONS = Object.freeze({
  ORDER: "order",
  NEWEST: "newest",
  OLDEST: "oldest",
  TITLE: "title",
});

export const SERVICE_LIMITS = Object.freeze({
  MAX_APPLICATIONS: 20,
  MAX_BENEFITS: 20,
  MAX_GALLERY_IMAGES: 20,
  MAX_RELATED_SERVICES: 6,
  MAX_BUTTONS: 3,
  MAX_ORDER: 1000,
});

export const DEFAULT_SERVICES = [
  {
    title: "Helicopter Charter",
    slug: "helicopter-charter",
    order: 10,
  },
  {
    title: "Wedding Helicopter",
    slug: "wedding-helicopter",
    order: 20,
  },
  {
    title: "Election Helicopter Services",
    slug: "election-helicopter",
    order: 30,
  },
  {
    title: "Private Charters",
    slug: "private-charters",
    order: 40,
  },
  {
    title: "Corporate & Wedding Services",
    slug: "corporate-wedding",
    order: 50,
  },
  {
    title: "Big Aircraft Charter",
    slug: "big-aircraft-charter",
    order: 60,
  },
  {
    title: "VVIP Charters",
    slug: "vvip-charters",
    shortDescription: "Discreet, personalised aviation arrangements for distinguished travellers.",
    order: 70,
  },
  {
    title: "Helicopter Flower Dropping",
    slug: "helicopter-flower-dropping",
    shortDescription: "Aerial flower showers for weddings, ceremonies and celebrations.",
    order: 80,
  },
  {
    title: "Helicopter Joy Rides",
    slug: "helicopter-joy-rides",
    shortDescription: "Memorable scenic helicopter sightseeing experiences.",
    order: 90,
  },
  {
    title: "Helicopter and Aircraft for Aerial Surveys",
    slug: "aerial-surveys",
    shortDescription: "Aviation arrangements for mapping, inspections and surveying.",
    order: 100,
  },
  {
    title: "Other Aviation Services",
    slug: "other-aviation-services",
    shortDescription: "Personalised assistance for unique aviation requirements.",
    order: 110,
  },
];
