import { z } from "zod";

import {
  SERVICE_STATUS,
  SERVICE_SORT_OPTIONS,
  SERVICE_LIMITS,
} from "./service.constants.js";

import { ALLOWED_FEATURE_ICONS } from "../sections/section.constants.js";

import {
  objectIdSchema,
  buttonSchema,
  linkSchema,
} from "../sections/schemas/common.schema.js";

const statusSchema = z.enum(
  Object.values(SERVICE_STATUS)
);

const titleSchema = z
  .string()
  .trim()
  .min(1)
  .max(150);

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(150)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Invalid slug format"
  );

const headingSchema = z
  .string()
  .trim()
  .max(200);

const imageSchema = objectIdSchema.nullable();

const buttonsSchema = z
  .array(buttonSchema)
  .max(SERVICE_LIMITS.MAX_BUTTONS);

const orderSchema = z
  .number()
  .int()
  .min(0)
  .max(SERVICE_LIMITS.MAX_ORDER);

const visibilitySchema = z.boolean();

const uniqueIdsSchema = (max) =>
  z.array(objectIdSchema)
    .max(max)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Duplicate IDs are not allowed"
    );

const bannerSchema = z.object({
  heading: headingSchema.optional(),
  subheading: z.string().trim().max(300).optional(),
  description: z.string().trim().max(2000).optional(),
  image: imageSchema.optional(),
  mobileImage: imageSchema.optional(),
  buttons: buttonsSchema.optional(),
  isVisible: visibilitySchema.optional(),
}).strict();

const overviewSchema = z.object({
  heading: headingSchema.optional(),
  description: z.string().trim().max(10000).optional(),
  image: imageSchema.optional(),
  label: z.string().trim().max(80).optional(),
  secondaryImage: imageSchema.optional(),
  isVisible: visibilitySchema.optional(),
}).strict();

const featureItemSchema = z.object({
  title: titleSchema,
  description: z.string().trim().max(1000).default(""),
  isVisible: visibilitySchema.default(true),
  href: z.union([z.literal(""), linkSchema]).optional(),
  linkLabel: z.string().trim().max(80).optional(),
  icon: z.enum(ALLOWED_FEATURE_ICONS).default("CheckCircle"),
  image: imageSchema.default(null),
}).strict();

const featureSectionSchema = (maxItems) =>
  z.object({
    heading: headingSchema.optional(),
    description: z.string().trim().max(5000).optional(),
    items: z.array(featureItemSchema).max(maxItems).optional(),
    isVisible: visibilitySchema.optional(),
  }).strict();

const gallerySchema = z.object({
  heading: headingSchema.optional(),
  images: uniqueIdsSchema(SERVICE_LIMITS.MAX_GALLERY_IMAGES).optional(),
  isVisible: visibilitySchema.optional(),
}).strict();

const ctaSchema = z.object({
  heading: headingSchema.optional(),
  description: z.string().trim().max(2000).optional(),
  mobileImage: imageSchema.optional(),
  backgroundImage: imageSchema.optional(),
  buttons: buttonsSchema.optional(),
  isVisible: visibilitySchema.optional(),
}).strict();

const seoSchema = z.object({
  metaTitle: z.string().trim().max(70).optional(),
  metaDescription: z.string().trim().max(170).optional(),
  keywords: z.array(z.string().trim().min(1).max(100)).max(20).optional(),
  ogImage: imageSchema.optional(),
  noIndex: z.boolean().optional(),
}).strict();

const editableServiceFields = {
  title: titleSchema.optional(),
  slug: slugSchema.optional(),
  shortDescription: z.string().trim().max(500).optional(),
  thumbnail: imageSchema.optional(),
  banner: bannerSchema.optional(),
  overview: overviewSchema.optional(),
  highlights: featureSectionSchema(20).optional(),
  options: featureSectionSchema(20).optional(),
  process: featureSectionSchema(20).optional(),
  faqSettings: z.object({
    heading: headingSchema.optional(),
    description: z.string().trim().max(5000).optional(),
    includeGeneral: visibilitySchema.optional(),
    openFirst: visibilitySchema.optional(),
    isVisible: visibilitySchema.optional(),
  }).strict().optional(),
  applications: featureSectionSchema(SERVICE_LIMITS.MAX_APPLICATIONS).optional(),
  benefits: featureSectionSchema(SERVICE_LIMITS.MAX_BENEFITS).optional(),
  gallery: gallerySchema.optional(),
  cta: ctaSchema.optional(),
  relatedServices: uniqueIdsSchema(SERVICE_LIMITS.MAX_RELATED_SERVICES).optional(),
  seo: seoSchema.optional(),
  isFeatured: z.boolean().optional(),
  order: orderSchema.optional(),
};

export const createServiceSchema = z.object({
  ...editableServiceFields,
  title: titleSchema,
  isFeatured: z.boolean().default(false),
  order: orderSchema.default(0),
}).strict();

export const updateServiceSchema = z.object({
  ...editableServiceFields,
})
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );

export const serviceParamsSchema = z.object({
  id: objectIdSchema,
});

export const serviceSlugParamsSchema = z.object({
  slug: slugSchema,
});

export const serviceStatusSchema = z.object({
  status: statusSchema,
}).strict();

export const serviceFeaturedSchema = z.object({
  isFeatured: z.boolean(),
}).strict();

const listQueryFields = {
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(100).default(""),
  isFeatured: z.enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
  sort: z.enum(Object.values(SERVICE_SORT_OPTIONS)).default(SERVICE_SORT_OPTIONS.ORDER),
};

export const serviceQuerySchema = z.object({
  ...listQueryFields,
  status: statusSchema.optional(),
}).strict();

export const publicServiceQuerySchema = z.object({
  ...listQueryFields,
}).strict();
