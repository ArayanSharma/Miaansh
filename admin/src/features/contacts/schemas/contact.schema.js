import { z } from "zod";

export const contactNoteSchema = z.object({
  message: z.string()
    .trim()
    .min(2, "Enter a valid note")
    .max(2000, "Maximum 2000 characters allowed"),
});

export const contactStatusSchema = z.object({
  status: z.enum([
    "new",
    "in-review",
    "responded",
    "closed",
  ]),
});
