import { z } from "zod";

import {
  CONTACT_STATUS,
  CONTACT_SOURCE,
  CONTACT_SORT_OPTIONS,
  CONTACT_LIMITS,
} from "./contact.constants.js";

import { objectIdSchema } from "../sections/schemas/common.schema.js";

const statusSchema = z.enum(Object.values(CONTACT_STATUS));

const booleanQuerySchema = z.enum(["true", "false"])
  .transform((value) => value === "true");

const phoneSchema = z.string().trim().refine(
  (value) => value === "" || /^\+?[1-9]\d{7,14}$/.test(value),
  "Invalid phone number"
);

const dateSchema = z.string().date().transform((value) => new Date(`${value}T00:00:00.000+05:30`));

export const createContactSchema = z.object({
  name: z.string().trim().min(2).max(CONTACT_LIMITS.MAX_NAME),
  email: z.string().trim().email().max(CONTACT_LIMITS.MAX_EMAIL).toLowerCase(),
  phone: phoneSchema.default(""),
  subject: z.string().trim().min(3).max(CONTACT_LIMITS.MAX_SUBJECT),
  message: z.string().trim().min(10).max(CONTACT_LIMITS.MAX_MESSAGE),
  source: z.enum(Object.values(CONTACT_SOURCE)).default(CONTACT_SOURCE.CONTACT),
  consentAccepted: z.literal(true),
  website: z.string().max(0, "Invalid submission").default(""),
}).strict();

export const contactParamsSchema = z.object({ id: objectIdSchema });
export const contactStatusSchema = z.object({ status: statusSchema }).strict();
export const contactNoteSchema = z.object({
  message: z.string().trim().min(1).max(CONTACT_LIMITS.MAX_NOTE),
}).strict();
export const contactReadSchema = z.object({ isRead: z.boolean() }).strict();
export const contactArchiveSchema = z.object({ isArchived: z.boolean() }).strict();

const filterFields = {
  search: z.string().trim().max(100).default(""),
  status: statusSchema.optional(),
  source: z.enum(Object.values(CONTACT_SOURCE)).optional(),
  isRead: booleanQuerySchema.optional(),
  isArchived: booleanQuerySchema.optional(),
  fromDate: dateSchema.optional(),
  toDate: dateSchema.optional(),
  sort: z.enum(Object.values(CONTACT_SORT_OPTIONS)).default(CONTACT_SORT_OPTIONS.NEWEST),
};

const validateDateRange = (data) => (
  !data.fromDate || !data.toDate || data.fromDate <= data.toDate
);

export const contactQuerySchema = z.object({
  ...filterFields,
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(CONTACT_LIMITS.MAX_PAGE_LIMIT).default(20),
})
  .strict()
  .refine(validateDateRange, { path: ["toDate"], message: "Invalid date range" });

export const contactExportSchema = z.object(filterFields)
  .strict()
  .refine(validateDateRange, { path: ["toDate"], message: "Invalid date range" });
