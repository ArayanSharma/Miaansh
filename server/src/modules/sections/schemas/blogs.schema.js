import { z } from "zod";
import { baseContentFields, buttonsSchema } from "./common.schema.js";

export const blogsSchema = z.object({
  ...baseContentFields,
  limit: z.number().int().min(1).max(30).default(3),
  featuredOnly: z.boolean().default(false),
  buttons: buttonsSchema,
}).strict();
