import { z } from "zod";
import { baseContentFields, buttonsSchema, headingSchema, descriptionSchema, objectIdSchema } from "./common.schema.js";

export const blogsSchema = z.object({
  searchHeading: headingSchema.optional(),
  searchDescription: descriptionSchema.optional(),
  articleIds: z.array(objectIdSchema).max(4).refine(
    (ids) => new Set(ids).size === ids.length, "Choose each article only once"
  ).optional(),
  ...baseContentFields,
  limit: z.number().int().min(1).max(30).default(3),
  featuredOnly: z.boolean().default(false),
  buttons: buttonsSchema,
}).strict();
