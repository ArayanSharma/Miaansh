import { z } from "zod";
import { baseContentFields, imageSchema } from "./common.schema.js";

export const enquirySchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  panelHeading: z.string().trim().max(200).optional(),
  panelDescription: z.string().trim().max(1000).optional(),
  formDescription: z.string().trim().max(500).optional(),
  submitButtonText: z.string().trim().min(1).max(80).default("Submit Enquiry"),
  successMessage: z.string().trim().max(300).default("Thank you! Our team will contact you shortly."),
  privacyText: z.string().trim().max(500).default(""),
}).strict();
