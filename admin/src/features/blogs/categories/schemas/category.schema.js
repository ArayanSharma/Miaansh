import { z } from "zod";

export const blogCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Category name is required")
    .max(100),

  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug is required")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Enter a valid slug")
    .refine(
      (slug) => slug !== "all",
      '"all" is a reserved category slug'
    ),

  description: z.string().trim().max(1000),

  coverImage: z
    .string()
    .regex(/^[a-fA-F0-9]{24}$/)
    .nullable(),

  status: z.enum(["active", "inactive"]),

  order: z.coerce.number().int().min(0).max(10000),
});
