import { z } from "zod";

const passwordByteLength = (value) =>
  new TextEncoder().encode(value).length;

const passwordSchema = z
  .string()
  .min(12, "Password must contain at least 12 characters")
  .refine(
    (value) => passwordByteLength(value) <= 72,
    "Password must not exceed 72 bytes"
  );

// Login validation
export const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .email("Enter a valid email address")
      .toLowerCase(),

    password: z
      .string()
      .min(1, "Password is required")
      .refine(
        (value) => passwordByteLength(value) <= 72,
        "Password must not exceed 72 bytes"
      ),
  })
  .strict();

// Profile validation
export const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(100, "Name must not exceed 100 characters"),
  })
  .strict();

// Change password validation
export const changePasswordSchema = z
  .object({
    currentPassword: passwordSchema,

    newPassword: passwordSchema,

    confirmPassword: passwordSchema,
  })
  .strict()
  .refine(
    (data) => data.newPassword === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  )
  .refine(
    (data) => data.currentPassword !== data.newPassword,
    {
      message:
        "New password must be different from current password",
      path: ["newPassword"],
    }
  );
