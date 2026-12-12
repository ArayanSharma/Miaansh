import { z } from "zod";

const objectId = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Select a valid record");

export const gallerySchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Image title is required")
    .max(150),

  description: z.string().trim().max(2000),

  image: objectId,

  category: objectId,

  altText: z.string().trim().max(300),

  location: z.string().trim().max(200),

  eventDate: z.union([z.literal(""), z.iso.date()]),

  status: z.enum(["active", "inactive"]),

  isFeatured: z.boolean(),

  order: z.coerce.number().int().min(0).max(10000),
});

export const bulkGallerySchema = z.object({
  titlePrefix: z.string().trim().max(120).optional(),

  category: objectId,

  images: z
    .array(objectId)
    .min(1, "Select at least one image")
    .max(20)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Duplicate images are not allowed"
    ),

  status: z.enum(["active", "inactive"]),
});
