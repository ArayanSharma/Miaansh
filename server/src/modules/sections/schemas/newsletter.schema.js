import { z } from "zod";
import { baseContentFields, imageSchema } from "./common.schema.js";

export const newsletterSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  placeholder: z.string().trim().min(1).max(120),
  submitButtonText: z.string().trim().min(1).max(80),
  privacyText: z.string().trim().max(500).default(""),
}).strict();
