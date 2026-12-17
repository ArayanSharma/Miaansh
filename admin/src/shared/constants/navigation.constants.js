import {
  LayoutDashboard,
  Images,
  Files,
  PanelsTopLeft,
  Plane,
  Image,
  Newspaper,
  MessageSquareQuote,
  CircleHelp,
  ClipboardList,
  Mail,
  Settings,
} from "lucide-react";

import { ROUTES } from "./routes.constants";

export const NAVIGATION_GROUPS = [
  {
    title: "Workspace",
    items: [
      {
        label: "Dashboard",
        path: ROUTES.DASHBOARD,
        icon: LayoutDashboard,
        end: true,
      },
    ],
  },

  {
    title: "Content Management",
    items: [
      {
        label: "Media Library",
        path: ROUTES.MEDIA,
        icon: Images,
      },
      {
        label: "Pages",
        path: ROUTES.PAGES,
        icon: Files,
      },
      {
        label: "Banners",
        path: ROUTES.BANNERS,
        icon: PanelsTopLeft,
      },
      {
        label: "Services",
        path: ROUTES.SERVICES,
        icon: Plane,
      },
      {
        label: "Gallery",
        path: ROUTES.GALLERY,
        icon: Image,
      },
      {
        label: "Blogs",
        path: ROUTES.BLOGS,
        icon: Newspaper,
      },
      {
        label: "Testimonials",
        path: ROUTES.TESTIMONIALS,
        icon: MessageSquareQuote,
      },
      {
        label: "FAQs",
        path: ROUTES.FAQS,
        icon: CircleHelp,
      },
    ],
  },

  {
    title: "Communication",
    items: [
      { label: "Newsletter", path: ROUTES.NEWSLETTERS, icon: Mail },
      {
        label: "Enquiries",
        path: ROUTES.ENQUIRIES,
        icon: ClipboardList,
      },
      {
        label: "Contacts",
        path: ROUTES.CONTACTS,
        icon: Mail,
      },
    ],
  },

  {
    title: "Configuration",
    items: [
      {
        label: "Website Settings",
        path: ROUTES.SETTINGS,
        icon: Settings,
      },
    ],
  },
];

export const NAVIGATION_ITEMS = NAVIGATION_GROUPS.flatMap(
  (group) => group.items
);
