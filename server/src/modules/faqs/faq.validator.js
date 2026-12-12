import { z } from "zod";

import {
  FAQ_STATUS,
  FAQ_SCOPE,
  FAQ_SORT_OPTIONS,
  FAQ_LIMITS,
} from "./faq.constants.js";

import { objectIdSchema } from "../sections/schemas/common.schema.js";

const questionSchema = z.string().trim().min(1).max(FAQ_LIMITS.MAX_QUESTION);
const answerSchema = z.string().trim().min(1).max(FAQ_LIMITS.MAX_ANSWER);
const scopeSchema = z.enum(Object.values(FAQ_SCOPE));
const statusSchema = z.enum(Object.values(FAQ_STATUS));

const orderSchema = z
  .number()
  .int()
  .min(0)
  .max(FAQ_LIMITS.MAX_ORDER);

const booleanQuerySchema = z.enum(["true", "false"])
  .transform((value) => value === "true");

export const createFaqSchema = z.object({
  question: questionSchema,
  answer: answerSchema,
  scope: scopeSchema.default(FAQ_SCOPE.GENERAL),
  service: objectIdSchema.nullable().default(null),
  status: statusSchema.default(FAQ_STATUS.INACTIVE),
  isFeatured: z.boolean().default(false),
  order: orderSchema.default(0),
})
  .strict()
  .superRefine((data, ctx) => {
    if (data.scope === FAQ_SCOPE.SERVICE && !data.service) {
      ctx.addIssue({ code: "custom", path: ["service"], message: "Service is required" });
    }

    if (data.scope === FAQ_SCOPE.GENERAL && data.service) {
      ctx.addIssue({ code: "custom", path: ["service"], message: "General FAQs cannot reference a service" });
    }
  });

export const updateFaqSchema = z.object({
  question: questionSchema.optional(),
  answer: answerSchema.optional(),
  scope: scopeSchema.optional(),
  service: objectIdSchema.nullable().optional(),
  status: statusSchema.optional(),
  isFeatured: z.boolean().optional(),
  order: orderSchema.optional(),
})
  .strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const faqParamsSchema = z.object({ id: objectIdSchema });
export const faqStatusSchema = z.object({ status: statusSchema }).strict();
export const faqFeaturedSchema = z.object({ isFeatured: z.boolean() }).strict();

export const faqQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(FAQ_LIMITS.MAX_PAGE_LIMIT).default(20),
  search: z.string().trim().max(100).default(""),
  status: statusSchema.optional(),
  scope: scopeSchema.optional(),
  service: objectIdSchema.optional(),
  isFeatured: booleanQuerySchema.optional(),
  sort: z.enum(Object.values(FAQ_SORT_OPTIONS)).default(FAQ_SORT_OPTIONS.ORDER),
}).strict();

export const publicFaqQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(FAQ_LIMITS.MAX_PUBLIC_LIMIT).default(10),
  featuredOnly: z.preprocess((value) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  }, z.boolean()).default(false),
  serviceSlug: z.string().trim().max(150)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  includeGeneral: z.preprocess((value) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  }, z.boolean()).default(false),
})
  .strict()
  .refine(
    (data) => !data.includeGeneral || !!data.serviceSlug,
    { path: ["includeGeneral"], message: "serviceSlug is required with includeGeneral" }
  );
