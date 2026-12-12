import { z } from "zod";
import { baseContentFields, imageSchema, buttonsSchema } from "./common.schema.js";

export const ctaSchema = z.object({
  ...baseContentFields,
  backgroundImage: imageSchema,
  buttons: buttonsSchema,
}).strict();
