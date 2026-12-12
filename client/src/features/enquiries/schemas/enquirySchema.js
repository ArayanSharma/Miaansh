import { z } from "zod";

const indianDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
});

export function todayInIndia() {
  const parts = Object.fromEntries(indianDate.formatToParts().map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(150),
  phone: z.string().trim().regex(/^\+?[1-9]\d{7,14}$/, "Enter a valid phone number with country code"),
  email: z.string().trim().email("Enter a valid email address").max(254),
  service: z.union([z.literal(""), z.string().regex(/^[a-f0-9]{24}$/i, "Select a valid service")]).transform((value) => value || null),
  departure: z.string().trim().max(200),
  destination: z.string().trim().max(200),
  travelDate: z.union([z.literal(""), z.iso.date()]).refine((value) => !value || value >= todayInIndia(), "Preferred date cannot be in the past").transform((value) => value || null),
  passengers: z.union([z.literal(""), z.coerce.number().int().min(1).max(500)]).transform((value) => value === "" ? null : value),
  message: z.string().trim().max(5000),
  consentAccepted: z.boolean().refine((value) => value, "Accept the consent statement to submit your enquiry"),
  website: z.string().max(0, "Invalid submission"),
}).refine(({ departure, destination }) => !departure || !destination || departure.toLowerCase() !== destination.toLowerCase(), {
  path: ["destination"],
  message: "Departure and destination must differ",
});
