import { z } from "zod";
import { PAGE_STATUS } from "./page.constants.js";
import { buttonSchema } from "../sections/schemas/common.schema.js";

const objectIdSchema = z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid ObjectId");

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(150)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format");

const bannerSchema = z.object({
  heading: z.string().trim().max(200).optional(),
  subheading: z.string().trim().max(500).optional(),
  image: objectIdSchema.nullable().optional(),
  secondaryImage: objectIdSchema.nullable().optional(),
  eyebrow: z.string().trim().max(80).optional(),
  helpEyebrow: z.string().trim().max(80).optional(),
  caption: z.string().trim().max(100).optional(),
  mobileImage: objectIdSchema.nullable().optional(),
  buttons: z.array(buttonSchema).max(3).optional(),
  isVisible: z.boolean().optional(),
}).strict();

const seoSchema = z.object({
  metaTitle: z.string().trim().max(70).optional(),
  metaDescription: z.string().trim().max(170).optional(),
  keywords: z.array(z.string().trim().min(1).max(100)).max(20).optional(),
  ogImage: objectIdSchema.nullable().optional(),
  noIndex: z.boolean().optional(),
}).strict();

export const updatePageSchema = z.object({
  title: z.string().trim().min(1).max(150).optional(),
  slug: slugSchema.optional(),
  description: z.string().trim().max(2000).optional(),
  banner: bannerSchema.optional(),
  seo: seoSchema.optional(),
  order: z.number().int().min(0).max(1000).optional(),
  showInNavigation: z.boolean().optional(),
}).strict().refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const updatePageStatusSchema = z.object({
  status: z.enum(Object.values(PAGE_STATUS)),
}).strict();

export const pageParamsSchema = z.object({ id: objectIdSchema }).strict();
export const pageSlugParamsSchema = z.object({ slug: slugSchema }).strict();

export const pageQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(100).default(""),
  status: z.enum(Object.values(PAGE_STATUS)).optional(),
}).strict();
