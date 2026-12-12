import { z } from "zod";
import { baseContentFields, buttonsSchema } from "./common.schema.js";

export const servicesSchema = z.object({
  ...baseContentFields,
  limit: z.number().int().min(1).max(30).default(6),
  featuredOnly: z.boolean().default(false),
  buttons: buttonsSchema,
}).strict();
