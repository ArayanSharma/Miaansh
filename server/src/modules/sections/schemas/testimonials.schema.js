import { z } from "zod";
import { baseContentFields } from "./common.schema.js";

export const testimonialsSchema = z.object({
  ...baseContentFields,
  limit: z.number().int().min(1).max(20).default(6),
  featuredOnly: z.boolean().default(false),
}).strict();
