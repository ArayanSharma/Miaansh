import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Invalid media reference");

const passwordByteLength = (value) =>
  new TextEncoder().encode(value).length;

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(100, "Name is too long"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(254)
    .toLowerCase(),

  avatar: objectIdSchema.nullable(),
}).strict();

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, "Current password is required")
    .refine(
      (value) => passwordByteLength(value) <= 72,
      "Password exceeds maximum supported length"
    ),

  newPassword: z
    .string()
    .min(12, "Use at least 12 characters")
    .refine(
      (value) => passwordByteLength(value) <= 72,
      "Password must not exceed 72 bytes"
    ),

  confirmPassword: z
    .string()
    .min(1, "Confirm your new password"),
}).strict().superRefine((data, ctx) => {
  if (data.newPassword !== data.confirmPassword) {
    ctx.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "Passwords do not match",
    });
  }

  if (data.currentPassword === data.newPassword) {
    ctx.addIssue({
      code: "custom",
      path: ["newPassword"],
      message: "New password must be different",
    });
  }
});
