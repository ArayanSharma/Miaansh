import { z } from "zod";

import { objectIdSchema } from "../sections/schemas/common.schema.js";

const passwordSchema = z
  .string()
  .min(12, "Password must contain at least 12 characters")
  .refine(
    (value) => Buffer.byteLength(value, "utf8") <= 72,
    "Password must not exceed 72 bytes"
  );

export const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .email("Invalid email address")
      .toLowerCase(),
    password: z
      .string()
      .min(1, "Password is required")
      .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Invalid password length"
      ),
  })
  .strict();

export const updateProfileSchema = z
  .object({
    name: z.string().trim().min(2, "Name is required").max(100),
    email: z
      .string()
      .trim()
      .email("Enter a valid email address")
      .max(254)
      .toLowerCase()
      .optional(),
    avatar: objectIdSchema.nullable().optional(),
  })
  .strict();

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required")
      .refine(
        (value) => Buffer.byteLength(value, "utf8") <= 72,
        "Invalid password length"
      ),
    newPassword: passwordSchema,
    confirmPassword: passwordSchema.optional(),
  })
  .strict()
  .refine(
    (data) =>
      data.confirmPassword === undefined ||
      data.newPassword === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  )
  .refine(
    (data) => data.currentPassword !== data.newPassword,
    {
      message: "New password must be different",
      path: ["newPassword"],
    }
  );
