import { z } from "zod";

import {
  GALLERY_STATUS,
  GALLERY_LIMITS,
  GALLERY_SORT_OPTIONS,
  ALLOWED_GALLERY_ICONS,
} from "../gallery.constants.js";

import { objectIdSchema } from "../../sections/schemas/common.schema.js";

const statusSchema = z.enum(Object.values(GALLERY_STATUS));

const nameSchema = z.string().trim().min(1).max(100);

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid category slug")
  .refine((slug) => slug !== "all", "All is a reserved filter");

const orderSchema = z
  .number()
  .int()
  .min(0)
  .max(GALLERY_LIMITS.MAX_ORDER);

export const createCategorySchema = z.object({
  name: nameSchema,
  slug: slugSchema.optional(),
  description: z.string().trim().max(1000).default(""),
  coverImage: objectIdSchema.nullable().default(null),
  icon: z.enum(ALLOWED_GALLERY_ICONS).nullable().default(null),
  status: statusSchema.default(GALLERY_STATUS.ACTIVE),
  order: orderSchema.default(0),
}).strict();

export const updateCategorySchema = z.object({
  name: nameSchema.optional(),
  slug: slugSchema.optional(),
  description: z.string().trim().max(1000).optional(),
  coverImage: objectIdSchema.nullable().optional(),
  icon: z.enum(ALLOWED_GALLERY_ICONS).nullable().optional(),
  status: statusSchema.optional(),
  order: orderSchema.optional(),
})
  .strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const categoryParamsSchema = z.object({ id: objectIdSchema });

export const categoryStatusSchema = z.object({ status: statusSchema }).strict();

export const categoryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(GALLERY_LIMITS.MAX_PAGE_LIMIT).default(20),
  search: z.string().trim().max(100).default(""),
  status: statusSchema.optional(),
  sort: z.enum(Object.values(GALLERY_SORT_OPTIONS)).default(GALLERY_SORT_OPTIONS.ORDER),
}).strict();
