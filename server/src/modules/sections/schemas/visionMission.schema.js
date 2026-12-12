import { z } from "zod";
import { baseContentFields, headingSchema, descriptionSchema, imageSchema } from "./common.schema.js";

const visionMissionItemSchema = z.object({
  title: headingSchema,
  description: descriptionSchema,
  image: imageSchema,
}).strict();

export const visionMissionSchema = z.object({
  ...baseContentFields,
  vision: visionMissionItemSchema.default(() => ({ title: "Our Vision", description: "", image: null })),
  mission: visionMissionItemSchema.default(() => ({ title: "Our Mission", description: "", image: null })),
}).strict();
