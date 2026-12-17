import { z } from "zod";
import { enquirySchema } from "@/features/enquiries/schemas/enquirySchema";

const shared = enquirySchema.shape;

export const contactSchema = z.object({
  name: shared.name,
  email: shared.email.toLowerCase(),
  phone: shared.phone,
  company: z.string().trim().max(150),
  service: z.string().regex(/^[a-f0-9]{24}$/i, "Select a service"),
  message: z.string().trim().min(1, "Enter your message").max(5000),
  consentAccepted: shared.consentAccepted,
  website: shared.website,
});
