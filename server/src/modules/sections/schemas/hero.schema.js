import { z } from "zod";
import { baseContentFields, imageSchema, buttonsSchema } from "./common.schema.js";

export const heroSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  buttons: buttonsSchema,
}).strict();
