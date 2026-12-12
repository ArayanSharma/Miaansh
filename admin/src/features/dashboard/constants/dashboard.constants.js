import { NAVIGATION_GROUPS } from "@/shared/constants/navigation.constants";

import { ROUTES } from "@/shared/constants/routes.constants";

const MODULE_DESCRIPTIONS = {
  [ROUTES.MEDIA]: "Upload and manage website images.",

  [ROUTES.PAGES]: "Manage website pages and sections.",

  [ROUTES.BANNERS]:
    "Manage hero and promotional banners.",

  [ROUTES.SERVICES]:
    "Manage aviation services and details.",

  [ROUTES.GALLERY]:
    "Manage gallery images and categories.",

  [ROUTES.BLOGS]: "Create and manage website articles.",

  [ROUTES.TESTIMONIALS]: "Manage customer testimonials.",

  [ROUTES.FAQS]: "Manage frequently asked questions.",

  [ROUTES.ENQUIRIES]: "Manage customer charter requests.",

  [ROUTES.CONTACTS]: "Manage customer contact messages.",

  [ROUTES.SETTINGS]: "Manage website configuration.",
};

export const QUICK_ACCESS_GROUPS = NAVIGATION_GROUPS.filter(
  (group) => group.title !== "Workspace"
).map((group) => ({
  title: group.title,

  items: group.items.map((item) => ({
    ...item,

    description:
      MODULE_DESCRIPTIONS[item.path] ||
      `Manage ${item.label.toLowerCase()}.`,
  })),
}));
