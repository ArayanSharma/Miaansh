import { z } from "zod";

import {
  ENQUIRY_STATUS,
  ENQUIRY_SOURCE,
  TRIP_TYPE,
  ENQUIRY_SORT_OPTIONS,
  ENQUIRY_LIMITS,
} from "./enquiry.constants.js";

import { objectIdSchema } from "../sections/schemas/common.schema.js";

const statusSchema = z.enum(Object.values(ENQUIRY_STATUS));

const booleanQuerySchema = z.enum(["true", "false"])
  .transform((value) => value === "true");

const phoneSchema = z.string().trim().regex(
  /^\+?[1-9]\d{7,14}$/,
  "Enter a valid phone number with country code"
);

const dateSchema = z.string().date().transform((value) => new Date(`${value}T00:00:00.000+05:30`));

const getToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) => parts.find((part) => part.type === type).value;
  return new Date(`${get("year")}-${get("month")}-${get("day")}T00:00:00.000+05:30`);
};

export const createEnquirySchema = z.object({
  submissionId: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(ENQUIRY_LIMITS.MAX_NAME),
  email: z.string().trim().email().max(ENQUIRY_LIMITS.MAX_EMAIL).toLowerCase(),
  phone: phoneSchema,
  company: z.string().trim().max(150).default(""),
  service: objectIdSchema.nullable().default(null),
  departure: z.string().trim().max(ENQUIRY_LIMITS.MAX_LOCATION).default(""),
  destination: z.string().trim().max(ENQUIRY_LIMITS.MAX_LOCATION).default(""),
  tripType: z.enum(Object.values(TRIP_TYPE)).default(TRIP_TYPE.NOT_DECIDED),
  travelDate: dateSchema.nullable().default(null),
  returnDate: dateSchema.nullable().default(null),
  passengers: z.number().int().min(1).max(ENQUIRY_LIMITS.MAX_PASSENGERS).nullable().default(null),
  message: z.string().trim().max(ENQUIRY_LIMITS.MAX_MESSAGE).default(""),
  source: z.enum(Object.values(ENQUIRY_SOURCE)).default(ENQUIRY_SOURCE.REQUEST_CHARTER),
  consentAccepted: z.literal(true),
  website: z.string().max(0, "Invalid submission").default(""),
})
  .strict()
  .superRefine((data, ctx) => {
    if (data.source === ENQUIRY_SOURCE.CONTACT) {
      if (!data.service) ctx.addIssue({ code: "custom", path: ["service"], message: "Select a service" });
      if (!data.message) ctx.addIssue({ code: "custom", path: ["message"], message: "Enter your message" });
    }

    if (data.travelDate && data.travelDate < getToday()) {
      ctx.addIssue({ code: "custom", path: ["travelDate"], message: "Travel date cannot be in the past" });
    }

    if (data.tripType === TRIP_TYPE.ROUND_TRIP && (!data.travelDate || !data.returnDate)) {
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Travel and return dates are required" });
    }

    if (data.returnDate && data.tripType !== TRIP_TYPE.ROUND_TRIP) {
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Return date is only supported for round trips" });
    }

    if (data.returnDate && data.travelDate && data.returnDate < data.travelDate) {
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Return date cannot precede travel date" });
    }

    if (
      data.departure &&
      data.destination &&
      data.departure.toLowerCase() === data.destination.toLowerCase()
    ) {
      ctx.addIssue({ code: "custom", path: ["destination"], message: "Departure and destination must differ" });
    }
  });

export const enquiryParamsSchema = z.object({ id: objectIdSchema });
export const enquiryStatusSchema = z.object({ status: statusSchema }).strict();
export const enquiryNoteSchema = z.object({
  message: z.string().trim().min(1).max(ENQUIRY_LIMITS.MAX_NOTE),
}).strict();
export const enquiryReadSchema = z.object({ isRead: z.boolean() }).strict();
export const enquiryArchiveSchema = z.object({ isArchived: z.boolean() }).strict();

const filterFields = {
  search: z.string().trim().max(100).default(""),
  status: statusSchema.optional(),
  service: objectIdSchema.optional(),
  source: z.enum(Object.values(ENQUIRY_SOURCE)).optional(),
  isRead: booleanQuerySchema.optional(),
  isArchived: booleanQuerySchema.optional(),
  fromDate: dateSchema.optional(),
  toDate: dateSchema.optional(),
  sort: z.enum(Object.values(ENQUIRY_SORT_OPTIONS)).default(ENQUIRY_SORT_OPTIONS.NEWEST),
};

const validateDateRange = (data) => (
  !data.fromDate || !data.toDate || data.fromDate <= data.toDate
);

export const enquiryQuerySchema = z.object({
  ...filterFields,
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(ENQUIRY_LIMITS.MAX_PAGE_LIMIT).default(20),
})
  .strict()
  .refine(validateDateRange, { path: ["toDate"], message: "Invalid date range" });

export const enquiryExportSchema = z.object(filterFields)
  .strict()
  .refine(validateDateRange, { path: ["toDate"], message: "Invalid date range" });
