import { z } from "zod";

import { ALLOWED_FEATURE_ICONS } from "../constants/section.constants";

export const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid media ID");

export const imageSchema = objectIdSchema
  .nullable()
  .default(null);

export const headingSchema = z
  .string()
  .trim()
  .max(200)
  .default("");

export const subheadingSchema = z
  .string()
  .trim()
  .max(300)
  .default("");

export const descriptionSchema = z
  .string()
  .trim()
  .max(5000)
  .default("");

export const baseContentFields = {
  heading: headingSchema,
  subheading: subheadingSchema,
  description: descriptionSchema,
};

export const linkSchema = z
  .string()
  .trim()
  .max(500)
  .refine((value) => {
    if (value.includes("\\") || [...value].some(char => char < " " || char === "\u007f")) {
      return false;
    }

    if (
      value.startsWith("/") &&
      !value.startsWith("//")
    ) {
      return true;
    }

    try {
      const url = new URL(value);

      return (
        url.protocol === "https:" &&
        !url.username &&
        !url.password
      );
    } catch {
      return false;
    }
  }, "Enter a valid internal path or HTTPS URL");

export const buttonSchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, "Button label is required")
    .max(80),

  href: linkSchema,

  variant: z
    .enum(["primary", "secondary", "outline"])
    .default("primary"),

  target: z.enum(["_self", "_blank"]).default("_self"),
});

export const buttonsSchema = z
  .array(buttonSchema)
  .max(3)
  .default([]);

export const featureSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Feature title is required")
    .max(150),

  description: z.string().trim().max(1000).default(""),

  icon: z
    .enum(ALLOWED_FEATURE_ICONS)
    .default("CheckCircle"),

  image: imageSchema,
});
