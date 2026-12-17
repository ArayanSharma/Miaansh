import { lstat } from "node:fs/promises";
import path from "node:path";
import { ApiError } from "../../common/utils/ApiError.js";
import { storagePath } from "../../config/storage.js";
import { MEDIA_FOLDERS } from "./media.constants.js";
import { getMediaById } from "./media.service.js";

function missing() {
  return new ApiError(404, "File not found");
}

async function sendFile(res, next, folder, name) {
  let filename;
  try {
    filename = storagePath(folder, name);
    const directory = await lstat(path.dirname(filename));
    if (!directory.isDirectory() || !(await lstat(filename)).isFile()) throw missing();
  } catch (error) {
    if (error.code && error.code !== "ENOENT") throw error;
    throw missing();
  }
  if (folder !== MEDIA_FOLDERS.DOCUMENTS) {
    res.set("Cross-Origin-Resource-Policy", "cross-origin");
    res.set("Cache-Control", "public, max-age=86400, immutable");
  }
  res.sendFile(filename, { cacheControl: false }, error => {
    if (error) next(error.status === 404 ? missing() : error);
  });
}

export async function publicImage(req, res, next) {
  const { folder, filename } = req.params;
  if (folder === MEDIA_FOLDERS.DOCUMENTS || filename.endsWith(".pdf")) throw missing();
  await sendFile(res, next, folder, filename);
}

export async function privateDocument(req, res, next) {
  const media = await getMediaById(req.validated.params.id);
  if (media.resourceType !== "document" || media.folder !== MEDIA_FOLDERS.DOCUMENTS) throw missing();
  res.set("Content-Security-Policy", "default-src 'none'; sandbox");
  res.attachment(media.originalName);
  await sendFile(res, next, media.folder, media.publicId);
}
