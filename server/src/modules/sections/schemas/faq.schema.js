import { z } from "zod";
import { baseContentFields, imageSchema } from "./common.schema.js";

export const faqSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  featuredOnly: z.boolean().default(false),
  limit: z.number().int().min(1).max(50).default(10),
}).strict();
