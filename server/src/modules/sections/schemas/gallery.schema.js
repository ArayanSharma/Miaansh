import { z } from "zod";
import { baseContentFields, buttonsSchema } from "./common.schema.js";

export const gallerySchema = z.object({
  ...baseContentFields,
  limit: z.number().int().min(1).max(50).default(8),
  featuredOnly: z.boolean().default(false),
  showFilters: z.boolean().default(false),
  buttons: buttonsSchema,
}).strict();
