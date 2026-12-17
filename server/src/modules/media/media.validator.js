import { z } from "zod";
import { MEDIA_FOLDERS } from "./media.constants.js";

const folderSchema = z.enum(Object.values(MEDIA_FOLDERS));

export const uploadMediaSchema = z.object({
  title: z.string().trim().max(200).default(""),
  altText: z.string().trim().max(300).default(""),
  folder: folderSchema.exclude([MEDIA_FOLDERS.DOCUMENTS]).default(MEDIA_FOLDERS.GENERAL),
}).strict();

export const documentSchema = uploadMediaSchema.omit({ folder: true }).transform(data => ({
  ...data, folder: MEDIA_FOLDERS.DOCUMENTS,
}));

export const updateMediaSchema = z.object({
  title: z.string().trim().max(200).optional(),
  altText: z.string().trim().max(300).optional(),
}).strict().refine(
  (data) => Object.keys(data).length > 0,
  "At least one field is required"
);

export const mediaQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(100).default(""),
  folder: folderSchema.optional(),
  sort: z.enum(["newest", "oldest", "largest", "smallest"]).default("newest"),
}).strict();

export const mediaParamsSchema = z.object({
  id: z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid media ID"),
}).strict();
