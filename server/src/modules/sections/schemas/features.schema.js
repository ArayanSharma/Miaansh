import { z } from "zod";
import { ALLOWED_FEATURE_ICONS } from "../section.constants.js";
import { baseContentFields, imageSchema } from "./common.schema.js";

const featureItemSchema = z.object({
  title: z.string().trim().min(1).max(150),
  description: z.string().trim().max(1000).default(""),
  icon: z.enum(ALLOWED_FEATURE_ICONS).default("CheckCircle"),
  image: imageSchema,
}).strict();

export const featuresSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  items: z.array(featureItemSchema).max(20).default([]),
}).strict();
