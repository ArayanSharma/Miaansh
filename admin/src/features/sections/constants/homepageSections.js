import { ROUTES } from "@/shared/constants/routes.constants";

const link = (label, to) => ({ label, to });

export const HOMEPAGE_SECTIONS = {
  hero: {
    label: "Hero",
    links: [link("Manage hero banners", ROUTES.BANNERS)],
    publicPath: "/banners?placement=home-hero",
    publicLabel: "hero banners",
  },
  about: {
    label: "About",
    fields: { image: "Main image", highlights: "Highlights" },
  },
  services: {
    label: "Services",
    links: [link("Manage services", ROUTES.SERVICES)],
    publicPath: "/services?limit=1",
    publicLabel: "services",
    featuredParam: "isFeatured",
  },
  strengths: { label: "Strengths", fields: { image: "Main image", items: "Strength cards" } },
  founder: {
    label: "Founder",
    fields: { image: "Founder portrait", name: "Founder name", designation: "Designation", biography: "Biography" },
  },
  blogs: {
    label: "Blogs",
    links: [link("Manage blogs", ROUTES.BLOGS)],
    publicPath: "/blogs?limit=1",
    publicLabel: "blogs",
    featuredParam: "isFeatured",
  },
  gallery: {
    label: "Gallery",
    links: [link("Manage gallery", ROUTES.GALLERY), link("Manage categories and icons", ROUTES.GALLERY_CATEGORIES)],
    publicPath: "/gallery?limit=1",
    publicLabel: "gallery images",
    featuredParam: "isFeatured",
  },
  testimonials: {
    label: "Testimonials",
    links: [link("Manage testimonials and cover images", ROUTES.TESTIMONIALS)],
    publicPath: "/testimonials?limit=1",
    publicLabel: "testimonials",
    featuredParam: "featuredOnly",
  },
  enquiry: {
    label: "Charter Enquiry",
    links: [link("View charter submissions", ROUTES.ENQUIRIES)],
  },
  faq: {
    label: "FAQ",
    fields: { image: "Section image" },
    links: [link("Manage FAQ questions", ROUTES.FAQS)],
    publicPath: "/faqs?limit=1",
    publicLabel: "FAQs",
    featuredParam: "featuredOnly",
  },
};
