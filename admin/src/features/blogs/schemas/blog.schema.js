import { z } from "zod";

import { RESERVED_BLOG_SLUGS } from "../constants/blog.constants";

const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid media reference");

export const blogSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Blog title is required")
    .max(200),

  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug is required")
    .max(200)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Enter a valid slug"
    )
    .refine(
      (value) => !RESERVED_BLOG_SLUGS.includes(value),
      "Reserved blog slug"
    ),

  excerpt: z.string().trim().max(500),

  content: z.string().max(200000),

  featuredImage: objectIdSchema.nullable(),

  thumbnail: objectIdSchema.nullable(),

  category: objectIdSchema,

  author: z.object({
    name: z
      .string()
      .trim()
      .min(1, "Author name is required")
      .max(150),
    designation: z.string().trim().max(150),
    avatar: objectIdSchema.nullable(),
  }),

  tags: z
    .array(z.string().trim().min(1).max(50).toLowerCase())
    .max(15),

  isFeatured: z.boolean(),

  order: z.coerce.number().int().min(0).max(10000),

  seo: z.object({
    metaTitle: z.string().trim().max(70),

    metaDescription: z.string().trim().max(170),

    keywords: z
      .array(z.string().trim().min(1).max(100))
      .max(20),

    ogImage: objectIdSchema.nullable(),

    noIndex: z.boolean(),
  }),
});
