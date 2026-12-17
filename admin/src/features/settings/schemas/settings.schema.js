import { z } from "zod";

import {
  imageSchema,
  linkSchema,
} from "@/features/sections/schemas/common.schema";

const text = (max = 200) =>
  z.string().trim().max(max);

const optionalHttpsUrl = (max = 500) =>
  z
    .string()
    .trim()
    .max(max)
    .refine((value) => {
      if (!value) return true;

      try {
        const url = new URL(value);

        return (
          url.protocol === "https:" &&
          !url.username &&
          !url.password
        );
      } catch {
        return false;
      }
    }, "Enter a valid HTTPS URL");

const optionalLink = z.union([
  z.literal(""),
  linkSchema,
]);

const phoneSchema = z
  .string()
  .trim()
  .regex(
    /^\+?[1-9]\d{7,14}$/,
    "Enter a valid phone number"
  );

export const generalSchema = z.object({
  siteName: text(150).min(2, "Website name is required"),
  tagline: text(200),
  description: text(3000),
}).strict();

export const brandingSchema = z.object({
  logo: imageSchema,
  footerLogo: imageSchema,
  favicon: imageSchema,
}).strict();

export const contactSchema = z.object({
  phones: z.array(
    z.object({
      label: text(80).min(1, "Label is required"),
      number: phoneSchema,
    }).strict()
  ).max(5),

  emails: z.array(
    z.object({
      label: text(80).min(1, "Label is required"),
      email: z.string().trim().email("Invalid email").max(254).toLowerCase(),
    }).strict()
  ).max(5),

  whatsapp: z.union([
    z.literal(""),
    phoneSchema,
  ]),
}).strict();

export const officeSchema = z.object({
  address: text(1000),
  city: text(100),
  state: text(100),
  country: text(100),
  postalCode: text(20),
  businessHours: text(500),
  mapUrl: optionalHttpsUrl(2000),
  mapEmbedUrl: optionalHttpsUrl(3000).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.origin === "https://www.google.com" && url.pathname === "/maps/embed" && url.searchParams.has("pb");
    } catch {
      return false;
    }
  }, "Enter a Google Maps embed URL from Share > Embed a map"),
}).strict();

export const socialSchema = z.object({
  facebook: optionalHttpsUrl(),
  instagram: optionalHttpsUrl(),
  linkedin: optionalHttpsUrl(),
  youtube: optionalHttpsUrl(),
  x: optionalHttpsUrl(),
}).strict();

export const headerSchema = z.object({
  showNavigation: z.boolean(),
  showCTA: z.boolean(),
  ctaText: text(80).min(1, "CTA text is required"),
  ctaLink: linkSchema,
}).strict();

export const footerSchema = z.object({
  description: text(3000),
  copyrightText: text(300),
  showSocialLinks: z.boolean(),
  showContactInfo: z.boolean(),

  quickLinks: z.array(
    z.object({
      label: text(100).min(1, "Link label is required"),
      href: linkSchema,
      target: z.enum(["_self", "_blank"]),
      isVisible: z.boolean(),
      order: z.number().int().min(0).max(1000),
    }).strict()
  ).max(20),
}).strict();

export const seoSchema = z.object({
  metaTitle: text(70),
  metaDescription: text(170),
  keywords: z.array(
    text(80).min(1)
  ).max(30),
  ogImage: imageSchema,
  noIndex: z.boolean(),
}).strict();

export const legalSchema = z.object({
  privacyPolicyUrl: optionalHttpsUrl(2000),
  privacyPolicy: text(50000),
  termsAndConditions: text(50000),
}).strict();

export const configurationSchema = z.object({
  maintenanceMode: z.boolean(),
  maintenanceMessage: text(1000),

  announcement: z.object({
    isVisible: z.boolean(),
    message: text(500),
    link: optionalLink,
  }).strict(),
}).strict().superRefine((data, ctx) => {
  if (
    data.maintenanceMode &&
    !data.maintenanceMessage
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["maintenanceMessage"],
      message: "Maintenance message is required",
    });
  }

  if (
    data.announcement.isVisible &&
    !data.announcement.message
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["announcement", "message"],
      message: "Announcement message is required",
    });
  }
});
