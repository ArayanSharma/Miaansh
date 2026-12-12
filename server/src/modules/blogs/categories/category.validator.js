import { z } from "zod";

import {
  BLOG_CATEGORY_STATUS,
  BLOG_LIMITS,
  RESERVED_CATEGORY_SLUGS,
} from "../blog.constants.js";

import { objectIdSchema } from "../../sections/schemas/common.schema.js";

const statusSchema = z.enum(Object.values(BLOG_CATEGORY_STATUS));

const nameSchema = z.string().trim().min(1).max(100);

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .refine(
    (value) => !RESERVED_CATEGORY_SLUGS.includes(value),
    "Reserved category slug"
  );

const orderSchema = z
  .number()
  .int()
  .min(0)
  .max(BLOG_LIMITS.MAX_ORDER);

export const createCategorySchema = z.object({
  name: nameSchema,
  slug: slugSchema.optional(),
  description: z.string().trim().max(1000).default(""),
  coverImage: objectIdSchema.nullable().default(null),
  status: statusSchema.default(BLOG_CATEGORY_STATUS.ACTIVE),
  order: orderSchema.default(0),
}).strict();

export const updateCategorySchema = z.object({
  name: nameSchema.optional(),
  slug: slugSchema.optional(),
  description: z.string().trim().max(1000).optional(),
  coverImage: objectIdSchema.nullable().optional(),
  status: statusSchema.optional(),
  order: orderSchema.optional(),
})
  .strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const categoryParamsSchema = z.object({ id: objectIdSchema });
export const categoryStatusSchema = z.object({ status: statusSchema }).strict();

export const categoryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(BLOG_LIMITS.MAX_PAGE_LIMIT).default(20),
  search: z.string().trim().max(100).default(""),
  status: statusSchema.optional(),
}).strict();
