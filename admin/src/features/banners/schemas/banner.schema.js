import { z } from "zod";

import {
  objectIdSchema,
  imageSchema,
  buttonsSchema,
  headingSchema,
  subheadingSchema,
} from "@/features/sections/schemas/common.schema";

const dateTimeSchema = z.string().refine(
  (value) =>
    value === "" ||
    (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) &&
      Number.isFinite(new Date(value).getTime())),
  "Invalid date and time"
);

export const bannerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Banner name is required")
      .max(150),

    placement: z.enum(["home-hero", "promotional"]),

    heading: headingSchema,

    subheading: subheadingSchema,

    description: z
      .string()
      .trim()
      .max(2000, "Description must not exceed 2000 characters")
      .default(""),

    desktopImage: objectIdSchema
      .nullable()
      .refine(
        (value) => Boolean(value),
        "Desktop image is required"
      ),

    mobileImage: imageSchema,
    foregroundImage: imageSchema,

    buttons: buttonsSchema,

    status: z.enum(["active", "inactive"]),

    order: z.coerce.number().int().min(0).max(1000),

    startDate: dateTimeSchema,

    endDate: dateTimeSchema,
  })
  .superRefine((data, ctx) => {
    if (data.startDate && data.endDate) {
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);

      if (end <= start) {
        ctx.addIssue({
          code: "custom",
          path: ["endDate"],
          message: "End date must be after start date",
        });
      }
    }
  });
