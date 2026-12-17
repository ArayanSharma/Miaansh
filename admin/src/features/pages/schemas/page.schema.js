import { z } from "zod";
import { buttonsSchema } from "@/features/sections/schemas/common.schema";

const mediaIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid media ID")
  .nullable();

export const pageBannerSchema = z.object({
  heading: z.string().trim().max(200),

  subheading: z.string().trim().max(500),

  image: mediaIdSchema,
  secondaryImage: mediaIdSchema.optional(),
  eyebrow: z.string().trim().max(80).optional(),
  helpEyebrow: z.string().trim().max(80).optional(),
  caption: z.string().trim().max(100).optional(),
  mobileImage: mediaIdSchema.optional(),
  buttons: buttonsSchema,

  isVisible: z.boolean(),
});

export const pageSeoSchema = z.object({
  metaTitle: z
    .string()
    .trim()
    .max(70, "Meta title must not exceed 70 characters"),

  metaDescription: z
    .string()
    .trim()
    .max(
      170,
      "Meta description must not exceed 170 characters"
    ),

  keywords: z
    .array(z.string().trim().min(1).max(100))
    .max(20),

  ogImage: mediaIdSchema,

  noIndex: z.boolean(),
});

export const pageSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Page title is required")
    .max(150),

  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Slug is required")
    .max(150)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and hyphens"
    )
    .refine(
      (value) => !["navigation", "privacy-policy", "terms-and-conditions", "design-preview"].includes(value),
      "This slug is reserved"
    ),

  description: z
    .string()
    .trim()
    .max(2000, "Description must not exceed 2000 characters"),

  order: z.coerce.number().int().min(0).max(1000),

  showInNavigation: z.boolean(),

  banner: pageBannerSchema,

  seo: pageSeoSchema,
});
