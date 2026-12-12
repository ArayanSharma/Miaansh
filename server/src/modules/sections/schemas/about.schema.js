import { z } from "zod";
import { ALLOWED_FEATURE_ICONS } from "../section.constants.js";
import { baseContentFields, imageSchema, buttonsSchema, objectIdSchema } from "./common.schema.js";

const highlightTitle = z.string().trim().min(1).max(200);
const highlightSchema = z.union([
  highlightTitle,
  z.object({
    title: highlightTitle,
    description: z.string().trim().max(1000).optional(),
    icon: z.enum(ALLOWED_FEATURE_ICONS).nullable().default(null),
  }).strict(),
]);

export const aboutSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  secondaryImage: imageSchema,
  images: z.array(objectIdSchema).max(5).default([]),
  highlights: z.array(highlightSchema).max(10).default([]),
  buttons: buttonsSchema,
}).strict();
