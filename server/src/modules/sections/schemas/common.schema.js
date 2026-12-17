import { z } from "zod";
import { BUTTON_VARIANTS, LINK_TARGETS } from "../section.constants.js";

export const objectIdSchema = z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid ObjectId").toLowerCase();
export const headingSchema = z.string().trim().max(200).default("");
export const subheadingSchema = z.string().trim().max(300).default("");
export const descriptionSchema = z.string().trim().max(5000).default("");
export const imageSchema = objectIdSchema.nullable().default(null);

export const linkSchema = z.string().trim().max(500).refine((value) => {
  if (value.startsWith("/") && !value.startsWith("//")) {
    return !value.includes("\\") && ![...value].some(char => char < " " || char === "\u007f");
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}, "Invalid link");

export const buttonSchema = z.object({
  label: z.string().trim().min(1).max(80),
  href: linkSchema,
  variant: z.enum(Object.values(BUTTON_VARIANTS)).default(BUTTON_VARIANTS.PRIMARY),
  target: z.enum(Object.values(LINK_TARGETS)).default(LINK_TARGETS.SELF),
}).strict();

export const buttonsSchema = z.array(buttonSchema).max(3).default([]);

export const baseContentFields = {
  heading: headingSchema,
  subheading: subheadingSchema,
  description: descriptionSchema,
};
