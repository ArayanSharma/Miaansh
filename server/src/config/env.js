import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({ quiet: true });

const httpUrl = z.string().url().refine((value) => /^https?:\/\//i.test(value), {
  message: "Use an HTTP or HTTPS URL",
});

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  MONGODB_URI: z.string().min(1),
  CLIENT_URL: httpUrl,
  ADMIN_URL: httpUrl,
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  ADMIN_NAME: z.string().min(2).optional(),
  ADMIN_EMAIL: z.string().email().optional(),
  ADMIN_PASSWORD: z.string().min(12).optional(),
  CLOUDINARY_CLOUD_NAME: z.string().min(1),
  CLOUDINARY_API_KEY: z.string().min(1),
  CLOUDINARY_API_SECRET: z.string().min(1),
  CLOUDINARY_FOLDER: z.string().default("miaansh-aviation"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment configuration:", result.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = result.data;

export const webOrigins = {
  client: new URL(env.CLIENT_URL).origin,
  admin: new URL(env.ADMIN_URL).origin,
};
