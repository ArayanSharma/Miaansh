export const SECTION_TYPES = Object.freeze({
  HERO: "hero",
  ABOUT: "about",
  FOUNDER: "founder",
  VISION_MISSION: "vision-mission",
  FEATURES: "features",
  SERVICES: "services",
  GALLERY: "gallery",
  TESTIMONIALS: "testimonials",
  BLOGS: "blogs",
  FAQ: "faq",
  CTA: "cta",
  NEWSLETTER: "newsletter",
  ENQUIRY: "enquiry",
  CONTACT_FORM: "contact-form",
});

export const SECTION_LABELS = {
  hero: "Hero Section",
  about: "About Section",
  founder: "Founder Section",
  "vision-mission": "Vision & Mission",
  features: "Features",
  services: "Services",
  gallery: "Gallery",
  testimonials: "Testimonials",
  blogs: "Blogs",
  faq: "Frequently Asked Questions",
  cta: "Call to Action",
  newsletter: "Newsletter",
  enquiry: "Enquiry Form",
  "contact-form": "Contact Form",
};

export const ALLOWED_FEATURE_ICONS = Object.freeze([
  "Plane",
  "Clock",
  "ShieldCheck",
  "MapPin",
  "CalendarDays",
  "Users",
  "BriefcaseBusiness",
  "Heart",
  "Globe",
  "Headset",
  "CheckCircle",
  "Award",
  "Star",
  "Navigation",
  "SlidersHorizontal",
  "CalendarCheck",
  "Gem",
  "MessageCircle",
  "UserRound",
  "MessagesSquare",
  "UsersRound",
]);

export const FEATURE_ICON_OPTIONS = ALLOWED_FEATURE_ICONS.map(
  (icon) => ({
    label: icon,
    value: icon,
  })
);

export const BUTTON_VARIANTS = [
  { label: "Primary", value: "primary" },
  { label: "Secondary", value: "secondary" },
  { label: "Outline", value: "outline" },
];

export const LINK_TARGETS = [
  { label: "Same Tab", value: "_self" },
  { label: "New Tab", value: "_blank" },
];

export const DEFAULT_BUTTON = {
  label: "",
  href: "/",
  variant: "primary",
  target: "_self",
};

export const DEFAULT_FEATURE = {
  title: "",
  description: "",
  icon: "CheckCircle",
  image: null,
};
