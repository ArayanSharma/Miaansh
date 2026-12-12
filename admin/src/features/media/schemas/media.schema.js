import { z } from "zod";

import { MEDIA_FOLDERS } from "../constants/media.constants";

const folderValues = MEDIA_FOLDERS.map(
  (folder) => folder.value
);

export const mediaUploadSchema = z.object({
  title: z.string().trim().max(200),

  altText: z.string().trim().max(300),

  folder: z.enum(folderValues),
});

export const mediaEditSchema = z.object({
  title: z.string().trim().max(200),

  altText: z.string().trim().max(300),
});
