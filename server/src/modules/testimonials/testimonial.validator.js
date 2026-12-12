import { z } from "zod";

import {
  TESTIMONIAL_STATUS,
  TESTIMONIAL_SORT_OPTIONS,
  TESTIMONIAL_LIMITS,
} from "./testimonial.constants.js";

import { objectIdSchema } from "../sections/schemas/common.schema.js";

const nameSchema = z.string().trim().min(1).max(TESTIMONIAL_LIMITS.MAX_NAME);
const designationSchema = z.string().trim().max(TESTIMONIAL_LIMITS.MAX_DESIGNATION);
const companySchema = z.string().trim().max(TESTIMONIAL_LIMITS.MAX_COMPANY);
const messageSchema = z.string().trim().min(1).max(TESTIMONIAL_LIMITS.MAX_MESSAGE);

const ratingSchema = z
  .number()
  .int()
  .min(TESTIMONIAL_LIMITS.MIN_RATING)
  .max(TESTIMONIAL_LIMITS.MAX_RATING)
  .nullable();

const statusSchema = z.enum(Object.values(TESTIMONIAL_STATUS));

const orderSchema = z
  .number()
  .int()
  .min(0)
  .max(TESTIMONIAL_LIMITS.MAX_ORDER);

export const createTestimonialSchema = z.object({
  name: nameSchema,
  designation: designationSchema.default(""),
  company: companySchema.default(""),
  avatar: objectIdSchema.nullable().default(null),
  coverImage: objectIdSchema.nullable().default(null),
  message: messageSchema,
  rating: ratingSchema.default(null),
  status: statusSchema.default(TESTIMONIAL_STATUS.INACTIVE),
  isFeatured: z.boolean().default(false),
  order: orderSchema.default(0),
}).strict();

export const updateTestimonialSchema = z.object({
  name: nameSchema.optional(),
  designation: designationSchema.optional(),
  company: companySchema.optional(),
  avatar: objectIdSchema.nullable().optional(),
  coverImage: objectIdSchema.nullable().optional(),
  message: messageSchema.optional(),
  rating: ratingSchema.optional(),
  status: statusSchema.optional(),
  isFeatured: z.boolean().optional(),
  order: orderSchema.optional(),
})
  .strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const testimonialParamsSchema = z.object({ id: objectIdSchema });
export const testimonialStatusSchema = z.object({ status: statusSchema }).strict();
export const testimonialFeaturedSchema = z.object({ isFeatured: z.boolean() }).strict();

export const testimonialQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(TESTIMONIAL_LIMITS.MAX_PAGE_LIMIT).default(20),
  search: z.string().trim().max(100).default(""),
  status: statusSchema.optional(),
  isFeatured: z.enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  sort: z.enum(Object.values(TESTIMONIAL_SORT_OPTIONS)).default(TESTIMONIAL_SORT_OPTIONS.ORDER),
}).strict();

export const publicTestimonialQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(20).default(6),
  featuredOnly: z.enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
}).strict();
