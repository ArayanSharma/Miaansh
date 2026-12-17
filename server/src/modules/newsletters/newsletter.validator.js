import { z } from "zod";
import { objectIdSchema } from "../sections/schemas/common.schema.js";

export const subscription = z.object({
  email: z.string().trim().toLowerCase().max(254).email(),
  consentAccepted: z.literal(true),
  source: z.enum(["blogs", "article"]),
  website: z.string().max(200).optional(),
}).strict();

export const filters = z.object({
  search: z.string().trim().max(254).default(""),
  status: z.enum(["subscribed", "unsubscribed"]).optional(),
}).strict();

export const listQuery = filters.extend({
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const subscriberId = z.object({ id: objectIdSchema }).strict();
export const optOut = z.object({ status: z.literal("unsubscribed") }).strict();
