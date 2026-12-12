import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid media reference");

export const testimonialSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Customer name is required")
    .max(150),

  designation: z.string().trim().max(150),

  company: z.string().trim().max(150),

  avatar: objectIdSchema.nullable(),
  coverImage: objectIdSchema.nullable(),

  message: z
    .string()
    .trim()
    .min(10, "Enter at least 10 characters")
    .max(2000, "Maximum 2000 characters allowed"),

  rating: z.number().int().min(1).max(5).nullable(),

  order: z.coerce.number().int().min(0).max(1000),
});
