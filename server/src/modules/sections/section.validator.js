import { z } from "zod";
import { SECTION_TYPES, MAX_SECTION_ORDER } from "./section.constants.js";
import { objectIdSchema } from "./schemas/common.schema.js";

export const sectionParamsSchema = z.object({ id: objectIdSchema }).strict();
export const sectionPageParamsSchema = z.object({ pageId: objectIdSchema }).strict();
export const sectionSlugParamsSchema = z.object({
  slug: z.string().trim().toLowerCase().max(150).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
}).strict();

export const updateSectionSchema = z.object({
  name: z.string().trim().min(1).max(150).optional(),
  content: z.record(z.string(), z.unknown()).optional(),
  order: z.number().int().min(0).max(MAX_SECTION_ORDER).optional(),
  isVisible: z.boolean().optional(),
}).strict().refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const sectionVisibilitySchema = z.object({ isVisible: z.boolean() }).strict();

export const sectionQuerySchema = z.object({
  type: z.enum(Object.values(SECTION_TYPES)).optional(),
  isVisible: z.enum(["true", "false"]).transform((value) => value === "true").optional(),
}).strict();

export const reorderSectionsSchema = z.object({
  sections: z.array(z.object({
    id: objectIdSchema,
    order: z.number().int().min(0).max(MAX_SECTION_ORDER),
  }).strict()).min(1).max(100),
}).strict().superRefine((data, ctx) => {
  const ids = data.sections.map((section) => section.id);
  const orders = data.sections.map((section) => section.order);
  if (new Set(ids).size !== ids.length) ctx.addIssue({ code: "custom", message: "Duplicate section IDs are not allowed", path: ["sections"] });
  if (new Set(orders).size !== orders.length) ctx.addIssue({ code: "custom", message: "Duplicate section orders are not allowed", path: ["sections"] });
});
