import { z } from "zod";

import {
  BLOG_STATUS,
  BLOG_LIMITS,
  BLOG_SORT_OPTIONS,
  RESERVED_BLOG_SLUGS,
} from "./blog.constants.js";

import { objectIdSchema } from "../sections/schemas/common.schema.js";

const titleSchema = z.string().trim().min(1).max(BLOG_LIMITS.MAX_TITLE);

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(BLOG_LIMITS.MAX_SLUG)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .refine((value) => !RESERVED_BLOG_SLUGS.includes(value), "Reserved blog slug");

const excerptSchema = z.string().trim().max(BLOG_LIMITS.MAX_EXCERPT);
const contentSchema = z.string().max(BLOG_LIMITS.MAX_CONTENT);
const imageSchema = objectIdSchema.nullable();

const tagsSchema = z
  .array(z.string().trim().min(1).max(50).toLowerCase())
  .max(BLOG_LIMITS.MAX_TAGS)
  .transform((tags) => [...new Set(tags)]);

const orderSchema = z
  .number()
  .int()
  .min(0)
  .max(BLOG_LIMITS.MAX_ORDER);

const authorSchema = z.object({
  name: z.string().trim().min(1).max(150).default("Miaansh Aviation"),
  designation: z.string().trim().max(150).default(""),
  avatar: imageSchema.default(null),
}).strict();

const seoSchema = z.object({
  metaTitle: z.string().trim().max(70).default(""),
  metaDescription: z.string().trim().max(170).default(""),
  keywords: z.array(z.string().trim().min(1).max(100)).max(20).default([]),
  ogImage: imageSchema.default(null),
  noIndex: z.boolean().default(false),
}).strict();

export const createBlogSchema = z.object({
  title: titleSchema,
  slug: slugSchema.optional(),
  excerpt: excerptSchema.default(""),
  content: contentSchema.default(""),
  featuredImage: imageSchema.default(null),
  thumbnail: imageSchema.default(null),
  category: objectIdSchema,
  author: authorSchema.default(() => ({
    name: "Miaansh Aviation",
    designation: "",
    avatar: null,
  })),
  tags: tagsSchema.default([]),
  isFeatured: z.boolean().default(false),
  order: orderSchema.default(0),
  seo: seoSchema.default(() => ({
    metaTitle: "",
    metaDescription: "",
    keywords: [],
    ogImage: null,
    noIndex: false,
  })),
}).strict();

export const updateBlogSchema = z.object({
  title: titleSchema.optional(),
  slug: slugSchema.optional(),
  excerpt: excerptSchema.optional(),
  content: contentSchema.optional(),
  featuredImage: imageSchema.optional(),
  thumbnail: imageSchema.optional(),
  category: objectIdSchema.optional(),
  author: z.object({
    name: z.string().trim().min(1).max(150).optional(),
    designation: z.string().trim().max(150).optional(),
    avatar: imageSchema.optional(),
  }).strict().optional(),
  tags: tagsSchema.optional(),
  isFeatured: z.boolean().optional(),
  order: orderSchema.optional(),
  seo: z.object({
    metaTitle: z.string().trim().max(70).optional(),
    metaDescription: z.string().trim().max(170).optional(),
    keywords: z.array(z.string().trim().min(1).max(100)).max(20).optional(),
    ogImage: imageSchema.optional(),
    noIndex: z.boolean().optional(),
  }).strict().optional(),
})
  .strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const blogParamsSchema = z.object({ id: objectIdSchema });
export const blogSlugParamsSchema = z.object({ slug: slugSchema });
export const blogStatusSchema = z.object({ status: z.enum(Object.values(BLOG_STATUS)) }).strict();
export const blogFeaturedSchema = z.object({ isFeatured: z.boolean() }).strict();

const listQueryFields = {
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(BLOG_LIMITS.MAX_PAGE_LIMIT).default(12),
  search: z.string().trim().max(100).default(""),
  tag: z.string().trim().toLowerCase().min(1).max(50).optional(),
  isFeatured: z.enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
  sort: z.enum(Object.values(BLOG_SORT_OPTIONS)).default(BLOG_SORT_OPTIONS.NEWEST),
};

export const blogQuerySchema = z.object({
  ...listQueryFields,
  category: objectIdSchema.optional(),
  status: z.enum(Object.values(BLOG_STATUS)).optional(),
}).strict();

export const publicBlogQuerySchema = z.object({
  ...listQueryFields,
  category: z.string().trim().toLowerCase().max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
}).strict();

export const relatedBlogQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(12).default(3),
}).strict();
