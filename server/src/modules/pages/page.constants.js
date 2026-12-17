export const PAGE_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
});

export const PAGE_KEYS = Object.freeze({
  HOME: "home",
  ABOUT: "about",
  SERVICES: "services",
  GALLERY: "gallery",
  BLOGS: "blogs",
  CONTACT: "contact",
  REQUEST_CHARTER: "request-charter",
});

export const CONTACT_BANNER = {
  eyebrow: "LET'S CONNECT",
  heading: "Every Extraordinary Journey Begins with a Conversation.",
  subheading: "Whether you are planning a private journey, organising a special occasion or exploring specialised aviation services, our team is here to understand your requirements and help you discover suitable aviation solutions.",
  caption: "PERSONALISED AVIATION EXPERIENCE",
  helpEyebrow: "HERE TO HELP",
  buttons: [
    { label: "Get in Touch", href: "/contact-us#contact-enquiry", variant: "primary" },
    { label: "Let's discuss your journey", href: "/contact-us#contact-enquiry", variant: "secondary" },
  ],
};

export const DEFAULT_PAGES = [
  { pageKey: PAGE_KEYS.HOME, title: "Home", slug: "home", order: 1 },
  { pageKey: PAGE_KEYS.ABOUT, title: "About Us", slug: "about-us", order: 2 },
  { pageKey: PAGE_KEYS.SERVICES, title: "Our Services", slug: "services", order: 3 },
  { pageKey: PAGE_KEYS.GALLERY, title: "Gallery", slug: "gallery", order: 4 },
  { pageKey: PAGE_KEYS.BLOGS, title: "Blogs", slug: "blogs", order: 5 },
  { pageKey: PAGE_KEYS.CONTACT, title: "Contact Us", slug: "contact-us", order: 6 },
  { pageKey: PAGE_KEYS.REQUEST_CHARTER, title: "Request a Charter", slug: "request-charter", order: 7 },
];
