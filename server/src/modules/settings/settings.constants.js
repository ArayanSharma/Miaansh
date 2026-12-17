export const SETTINGS_KEY = "global";

export const SETTINGS_GROUPS = Object.freeze({
  GENERAL: "general",
  BRANDING: "branding",
  CONTACT: "contact",
  OFFICE: "office",
  SOCIAL: "social",
  HEADER: "header",
  FOOTER: "footer",
  SEO: "seo",
  LEGAL: "legal",
  CONFIGURATION: "configuration",
});

export const SETTINGS_LIMITS = Object.freeze({
  MAX_PHONES: 5,
  MAX_EMAILS: 5,
  MAX_QUICK_LINKS: 20,
  MAX_KEYWORDS: 30,
  MAX_LEGAL_CONTENT: 50000,
});

export const DEFAULT_SETTINGS = {
  key: SETTINGS_KEY,
  general: { siteName: "Miaansh Aviation", tagline: "", description: "" },
  branding: { logo: null, footerLogo: null, favicon: null },
  contact: { phones: [], emails: [], whatsapp: "" },
  office: { address: "", city: "", state: "", country: "India", postalCode: "", businessHours: "", mapUrl: "", mapEmbedUrl: "" },
  social: { facebook: "", instagram: "", linkedin: "", youtube: "", x: "" },
  header: { showNavigation: true, showCTA: true, ctaText: "Request a Charter", ctaLink: "/request-charter" },
  footer: { description: "", copyrightText: "Miaansh Aviation. All rights reserved.", showSocialLinks: true, showContactInfo: true, quickLinks: [] },
  seo: { metaTitle: "Miaansh Aviation", metaDescription: "", keywords: [], ogImage: null, noIndex: false },
  legal: { privacyPolicyUrl: "", privacyPolicy: "", termsAndConditions: "", lastUpdatedAt: null },
  configuration: {
    maintenanceMode: false,
    maintenanceMessage: "Our website is currently under maintenance.",
    announcement: { isVisible: false, message: "", link: "" },
  },
};
