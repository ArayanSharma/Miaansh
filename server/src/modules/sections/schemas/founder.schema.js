import { z } from "zod";
import { headingSchema, subheadingSchema, imageSchema, descriptionSchema } from "./common.schema.js";

export const founderSchema = z.object({
  heading: headingSchema,
  subheading: subheadingSchema,
  name: z.string().trim().max(150).default(""),
  designation: z.string().trim().max(150).default(""),
  biography: descriptionSchema,
  quote: z.string().trim().max(500).default(""),
  image: imageSchema,
}).strict();
