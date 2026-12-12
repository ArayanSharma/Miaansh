import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, "Invalid service reference");

export const faqSchema = z
  .object({
    question: z
      .string()
      .trim()
      .min(5, "Enter a valid question")
      .max(300),

    answer: z
      .string()
      .trim()
      .min(10, "Answer must contain at least 10 characters")
      .max(5000),

    scope: z.enum(["general", "service"]),

    service: objectIdSchema.nullable(),

    status: z.enum(["active", "inactive"]).default("active"),

    isFeatured: z.boolean().default(false),

    order: z.coerce.number().int().min(0).max(1000),
  })
  .superRefine((values, context) => {
    if (values.scope === "service" && !values.service) {
      context.addIssue({
        code: "custom",
        path: ["service"],
        message: "Select a service",
      });
    }

    if (values.scope === "general" && values.service) {
      context.addIssue({
        code: "custom",
        path: ["service"],
        message: "General FAQs cannot reference a service",
      });
    }
  });
