import { z } from "zod";

import {
  GALLERY_STATUS,
  GALLERY_LIMITS,
  GALLERY_SORT_OPTIONS,
} from "./gallery.constants.js";

import { objectIdSchema } from "../sections/schemas/common.schema.js";

const statusSchema = z.enum(Object.values(GALLERY_STATUS));
const titleSchema = z.string().trim().min(1).max(150);
const descriptionSchema = z.string().trim().max(2000);
const altTextSchema = z.string().trim().max(300);
const locationSchema = z.string().trim().max(200);

const orderSchema = z
  .number()
  .int()
  .min(0)
  .max(GALLERY_LIMITS.MAX_ORDER);

const eventDateSchema = z
  .string()
  .datetime({ offset: true })
  .transform((value) => new Date(value))
  .nullable();

const categorySlugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const createGallerySchema = z.object({
  title: titleSchema,
  description: descriptionSchema.default(""),
  image: objectIdSchema,
  category: objectIdSchema,
  altText: altTextSchema.default(""),
  location: locationSchema.default(""),
  eventDate: eventDateSchema.default(null),
  status: statusSchema.default(GALLERY_STATUS.INACTIVE),
  isFeatured: z.boolean().default(false),
  order: orderSchema.default(0),
}).strict();

export const updateGallerySchema = z.object({
  title: titleSchema.optional(),
  description: descriptionSchema.optional(),
  image: objectIdSchema.optional(),
  category: objectIdSchema.optional(),
  altText: altTextSchema.optional(),
  location: locationSchema.optional(),
  eventDate: eventDateSchema.optional(),
  status: statusSchema.optional(),
  isFeatured: z.boolean().optional(),
  order: orderSchema.optional(),
})
  .strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const bulkCreateGallerySchema = z.object({
  items: z
    .array(createGallerySchema)
    .min(1)
    .max(GALLERY_LIMITS.MAX_BULK_ITEMS),
})
  .strict()
  .superRefine((data, ctx) => {
    const seen = new Set();

    data.items.forEach((item, index) => {
      const key = `${item.category.toLowerCase()}:${item.image.toLowerCase()}`;

      if (seen.has(key)) {
        ctx.addIssue({
          code: "custom",
          path: ["items", index, "image"],
          message: "Duplicate image in the same category",
        });
      }

      seen.add(key);
    });
  });

export const galleryParamsSchema = z.object({ id: objectIdSchema });
export const galleryStatusSchema = z.object({ status: statusSchema }).strict();
export const galleryFeaturedSchema = z.object({ isFeatured: z.boolean() }).strict();

const listQueryFields = {
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(GALLERY_LIMITS.MAX_PAGE_LIMIT).default(20),
  search: z.string().trim().max(100).default(""),
  isFeatured: z.enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
  sort: z.enum(Object.values(GALLERY_SORT_OPTIONS)).default(GALLERY_SORT_OPTIONS.ORDER),
};

export const galleryQuerySchema = z.object({
  ...listQueryFields,
  category: objectIdSchema.optional(),
  status: statusSchema.optional(),
}).strict();

export const publicGalleryQuerySchema = z.object({
  ...listQueryFields,
  category: categorySlugSchema.optional(),
}).strict();
