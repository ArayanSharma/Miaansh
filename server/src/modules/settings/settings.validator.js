import { z } from "zod";

import { SETTINGS_GROUPS, SETTINGS_LIMITS } from "./settings.constants.js";
import { objectIdSchema, linkSchema } from "../sections/schemas/common.schema.js";

const text = (max) => z.string().trim().max(max);
const media = objectIdSchema.nullable();

const phone = z.string().trim().regex(/^\+?[1-9]\d{7,14}$/, "Invalid phone number");
const optionalPhone = z.union([phone, z.literal("")]);

const httpsUrl = (max = 500) => z.string().trim().max(max).refine((value) => {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}, "Enter a valid HTTPS URL");

const optionalLink = z.union([linkSchema, z.literal("")]);

const partialGroup = (schema) => schema.partial().strict().refine(
  (data) => Object.keys(data).length > 0,
  "At least one field is required"
);

export const generalSettingsSchema = partialGroup(z.object({
  siteName: z.string().trim().min(2).max(150),
  tagline: text(200),
  description: text(3000),
}));

export const brandingSettingsSchema = partialGroup(z.object({
  logo: media, footerLogo: media, favicon: media,
}));

export const contactSettingsSchema = partialGroup(z.object({
  phones: z.array(z.object({
    label: text(80),
    number: phone,
  }).strict()).max(SETTINGS_LIMITS.MAX_PHONES),
  emails: z.array(z.object({
    label: text(80),
    email: z.string().trim().email().max(254).toLowerCase(),
  }).strict()).max(SETTINGS_LIMITS.MAX_EMAILS),
  whatsapp: optionalPhone,
}));

export const officeSettingsSchema = partialGroup(z.object({
  address: text(1000), city: text(100), state: text(100),
  country: text(100), postalCode: text(20),
  businessHours: text(500), mapUrl: httpsUrl(2000),
  mapEmbedUrl: httpsUrl(3000).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.origin === "https://www.google.com" && url.pathname === "/maps/embed" && url.searchParams.has("pb");
    } catch {
      return false;
    }
  }, "Enter a Google Maps embed URL from Share > Embed a map"),
}));

export const socialSettingsSchema = partialGroup(z.object({
  facebook: httpsUrl(), instagram: httpsUrl(), linkedin: httpsUrl(),
  youtube: httpsUrl(), x: httpsUrl(),
}));

export const headerSettingsSchema = partialGroup(z.object({
  showNavigation: z.boolean(), showCTA: z.boolean(),
  ctaText: z.string().trim().min(1).max(80), ctaLink: linkSchema,
}));

const quickLinkSchema = z.object({
  label: z.string().trim().min(1).max(100),
  href: linkSchema,
  target: z.enum(["_self", "_blank"]).default("_self"),
  isVisible: z.boolean().default(true),
  order: z.number().int().min(0).max(1000).default(0),
}).strict();

export const footerSettingsSchema = partialGroup(z.object({
  description: text(3000), copyrightText: text(300),
  showSocialLinks: z.boolean(), showContactInfo: z.boolean(),
  quickLinks: z.array(quickLinkSchema).max(SETTINGS_LIMITS.MAX_QUICK_LINKS),
}));

export const seoSettingsSchema = partialGroup(z.object({
  metaTitle: text(70), metaDescription: text(170),
  keywords: z.array(z.string().trim().min(1).max(80)).max(SETTINGS_LIMITS.MAX_KEYWORDS),
  ogImage: media, noIndex: z.boolean(),
}));

export const legalSettingsSchema = partialGroup(z.object({
  privacyPolicyUrl: httpsUrl(2000),
  privacyPolicy: text(SETTINGS_LIMITS.MAX_LEGAL_CONTENT),
  termsAndConditions: text(SETTINGS_LIMITS.MAX_LEGAL_CONTENT),
}));

export const configurationSettingsSchema = partialGroup(z.object({
  maintenanceMode: z.boolean(),
  maintenanceMessage: text(1000),
  announcement: partialGroup(z.object({
    isVisible: z.boolean(),
    message: text(500),
    link: optionalLink,
  })),
}));

export const settingsGroupParamsSchema = z.object({
  group: z.enum(Object.values(SETTINGS_GROUPS)),
});

export const SETTINGS_SCHEMA_REGISTRY = Object.freeze({
  general: generalSettingsSchema,
  branding: brandingSettingsSchema,
  contact: contactSettingsSchema,
  office: officeSettingsSchema,
  social: socialSettingsSchema,
  header: headerSettingsSchema,
  footer: footerSettingsSchema,
  seo: seoSettingsSchema,
  legal: legalSettingsSchema,
  configuration: configurationSettingsSchema,
});
