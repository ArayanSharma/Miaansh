import { randomUUID } from "node:crypto";
import { lstat, mkdir, unlink } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env } from "./env.js";
import { MEDIA_FOLDERS } from "../modules/media/media.constants.js";

const serverRoot = fileURLToPath(new URL("../../", import.meta.url));
export const uploadRoot = path.resolve(serverRoot, env.UPLOAD_DIR);
const origin = new URL(env.PUBLIC_API_ORIGIN || "http://localhost:" + env.PORT).origin;
export const staging = path.join(uploadRoot, ".staging");
const folders = new Set(Object.values(MEDIA_FOLDERS));
const storedName = /^[a-f0-9-]{36}\.(jpg|png|webp|avif|pdf)$/;

export async function ensureDirectory(directory) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const info = await lstat(directory);
  if (!info.isDirectory() || info.isSymbolicLink()) throw new Error("Invalid storage directory");
}

export async function initializeStorage() {
  await ensureDirectory(uploadRoot);
  for (const name of [...folders, ".staging"]) {
    await ensureDirectory(path.join(uploadRoot, name));
  }
}

export function storagePath(folder, filename) {
  if (!folders.has(folder) || !storedName.test(filename)) {
    throw new Error("Invalid storage location");
  }
  return path.join(uploadRoot, folder, filename);
}

// Existing Media projections use these two fields in both populate and aggregation.
export function localFields(folder, extension, id) {
  const publicId = randomUUID() + "." + extension;
  storagePath(folder, publicId);
  return { publicId, url: deliveryPath(folder, publicId, id) };
}

export function deliveryPath(folder, publicId, id) {
  return folder === MEDIA_FOLDERS.DOCUMENTS
    ? "/api/v1/admin/media/" + id + "/file"
    : "/uploads/" + folder + "/" + publicId;
}

export function mediaUrl(key, value) {
  if (key === "url" && typeof value === "string" &&
    (value.startsWith("/uploads/") || value.startsWith("/api/v1/admin/media/"))) {
    return origin + value;
  }
  return value;
}

export async function removeFile(filename) {
  for (let attempt = 0; ; attempt++) {
    try {
      await unlink(filename);
      return;
    } catch (error) {
      if (error.code === "ENOENT") return;
      if (attempt < 3 && ["EBUSY", "EPERM"].includes(error.code)) {
        await delay(100 * (attempt + 1));
        continue;
      }
      console.error("Media cleanup required", { code: error.code, file: path.basename(filename) });
      return;
    }
  }
}
