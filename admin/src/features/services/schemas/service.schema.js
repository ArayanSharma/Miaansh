import { z } from "zod";

import { ALLOWED_FEATURE_ICONS } from "@/features/sections/constants/section.constants";

import {
  objectIdSchema,
  imageSchema,
  buttonsSchema,
  linkSchema,
  headingSchema,
  subheadingSchema,
  descriptionSchema,
} from "@/features/sections/schemas/common.schema";

const featureItemSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Item title is required")
    .max(150),
  description: z.string().trim().max(1000).default(""),
  icon: z
    .enum(ALLOWED_FEATURE_ICONS)
    .default("CheckCircle"),
  image: imageSchema,
  isVisible: z.boolean().default(true),
  href: z.union([z.literal(""), linkSchema]).optional(),
  linkLabel: z.string().trim().max(80).optional(),
});

const featureSectionSchema = z.object({
  heading: headingSchema,
  description: descriptionSchema,
  items: z.array(featureItemSchema).max(20),
  isVisible: z.boolean(),
});

const uniqueIdsSchema = (max) =>
  z
    .array(objectIdSchema)
    .max(max)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Duplicate IDs are not allowed"
    );

export const serviceSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Service title is required")
    .max(150),

  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug is required")
    .max(150)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Enter a valid slug"
    ),

  shortDescription: z.string().trim().max(500),

  thumbnail: imageSchema,

  banner: z.object({
    heading: headingSchema,
    subheading: subheadingSchema,
    description: z.string().trim().max(2000),
    image: imageSchema,
    mobileImage: imageSchema,
    buttons: buttonsSchema,
    isVisible: z.boolean(),
  }),

  overview: z.object({
    heading: headingSchema,
    description: z.string().trim().max(10000),
    image: imageSchema,
    label: z.string().trim().max(80),
    secondaryImage: imageSchema,
    isVisible: z.boolean(),
  }),

  highlights: featureSectionSchema,
  options: featureSectionSchema,
  process: featureSectionSchema,
  faqSettings: z.object({
    heading: headingSchema,
    description: descriptionSchema,
    isVisible: z.boolean(),
    openFirst: z.boolean(),
    includeGeneral: z.boolean(),
  }),
  applications: featureSectionSchema,

  benefits: featureSectionSchema,

  gallery: z.object({
    heading: headingSchema,
    images: uniqueIdsSchema(20),
    isVisible: z.boolean(),
  }),

  cta: z.object({
    heading: headingSchema,
    description: z.string().trim().max(2000),
    mobileImage: imageSchema,
    backgroundImage: imageSchema,
    buttons: buttonsSchema,
    isVisible: z.boolean(),
  }),

  relatedServices: uniqueIdsSchema(6),

  seo: z.object({
    metaTitle: z.string().trim().max(70),
    metaDescription: z.string().trim().max(170),
    keywords: z
      .array(z.string().trim().min(1).max(100))
      .max(20),
    ogImage: imageSchema,
    noIndex: z.boolean(),
  }),

  status: z.enum(["draft", "published"]),

  isFeatured: z.boolean(),

  order: z.coerce.number().int().min(0).max(1000),
});
