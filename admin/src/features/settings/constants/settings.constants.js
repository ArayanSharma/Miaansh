import {
  Settings,
  Image,
  Phone,
  MapPin,
  Share2,
  PanelTop,
  PanelBottom,
  Search,
  FileText,
  SlidersHorizontal,
} from "lucide-react";

export const SETTINGS_GROUPS = [
  {
    key: "general",
    label: "General",
    description: "Manage website identity.",
    icon: Settings,
  },
  {
    key: "branding",
    label: "Branding",
    description: "Manage website logos and favicon.",
    icon: Image,
  },
  {
    key: "contact",
    label: "Contact Information",
    description: "Manage phone numbers and emails.",
    icon: Phone,
  },
  {
    key: "office",
    label: "Office Details",
    description: "Manage office location and hours.",
    icon: MapPin,
  },
  {
    key: "social",
    label: "Social Media",
    description: "Manage social media profiles.",
    icon: Share2,
  },
  {
    key: "header",
    label: "Header",
    description: "Manage navigation and header CTA.",
    icon: PanelTop,
  },
  {
    key: "footer",
    label: "Footer",
    description: "Manage footer content and links.",
    icon: PanelBottom,
  },
  {
    key: "seo",
    label: "SEO",
    description: "Manage global SEO configuration.",
    icon: Search,
  },
  {
    key: "legal",
    label: "Legal Pages",
    description: "Manage privacy policy and terms.",
    icon: FileText,
  },
  {
    key: "configuration",
    label: "Configuration",
    description: "Manage website operational settings.",
    icon: SlidersHorizontal,
  },
];

export const SETTINGS_DEFAULT_VALUES = {
  general: {
    siteName: "Miaansh Aviation",
    tagline: "",
    description: "",
  },

  branding: {
    logo: null,
    footerLogo: null,
    favicon: null,
  },

  contact: {
    phones: [],
    emails: [],
    whatsapp: "",
  },

  office: {
    address: "",
    city: "",
    state: "",
    country: "India",
    postalCode: "",
    businessHours: "",
    mapUrl: "",
    mapEmbedUrl: "",
  },

  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    x: "",
  },

  header: {
    showNavigation: true,
    showCTA: true,
    ctaText: "Request a Charter",
    ctaLink: "/request-charter",
  },

  footer: {
    description: "",
    copyrightText: "",
    showSocialLinks: true,
    showContactInfo: true,
    quickLinks: [],
  },

  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: [],
    ogImage: null,
    noIndex: false,
  },

  legal: {
    privacyPolicyUrl: "",
    privacyPolicy: "",
    termsAndConditions: "",
  },

  configuration: {
    maintenanceMode: false,
    maintenanceMessage: "",
    announcement: {
      isVisible: false,
      message: "",
      link: "",
    },
  },
};
