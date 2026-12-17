import { copyFile, readFile, constants } from "node:fs/promises";
import path from "node:path";
import { fileTypeFromBuffer } from "file-type";
import { ApiError } from "../../common/utils/ApiError.js";
import { localFields, removeFile, storagePath } from "../../config/storage.js";
import { MEDIA_FOLDERS, MAX_IMAGE_SIZE } from "./media.constants.js";
import { inspectImage } from "./imageFile.js";

async function validateDocument(file) {
  const invalid = new ApiError(415, "Only plain, unencrypted PDF documents are supported");
  const bytes = await readFile(file.path);
  if (file.mimetype !== "application/pdf" || (await fileTypeFromBuffer(bytes))?.ext !== "pdf") {
    throw invalid;
  }
  const text = bytes.toString("latin1");
  const end = /startxref\s+(\d+)\s+%%EOF\s*$/.exec(text);
  // Restrict uploads to classic cross-reference tables and reject hidden or active objects.
  const names = text.replace(/#([0-9a-f]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
  if (!/^%PDF-(1\.[0-7]|2\.0)\s/.test(text) || !end || !text.startsWith("xref", Number(end[1])) ||
      !/\/Type\s*\/Catalog\b/.test(text) ||
      /\/(JS|JavaScript|Launch|AA|OpenAction|EmbeddedFile|Filespec|XFA|RichMedia|Encrypt|ObjStm|SubmitForm|ImportData|GoToR|URI)\b/i.test(names)) {
    throw invalid;
  }
}

export async function prepareFile(file, folder, id) {
  const document = folder === MEDIA_FOLDERS.DOCUMENTS;
  const originalName = path.win32.basename(file.originalname).trim();
  if (!originalName || originalName.length > 255 || /\p{Cc}/u.test(originalName)) {
    throw new ApiError(400, "Invalid filename");
  }
  if (document) await validateDocument(file);
  // Decode one bounded input at a time. AVIF readers can keep file handles open on Windows.
  const image = document ? null : await inspectImage(await readFile(file.path), file.mimetype);
  const format = image?.format ?? "pdf";
  const ext = path.extname(originalName).slice(1).toLowerCase();
  if (ext !== format && !(format === "jpg" && ext === "jpeg")) {
    throw new ApiError(415, "Filename does not match the file type");
  }

  const fields = localFields(folder, format, id);
  const destination = storagePath(folder, fields.publicId);
  const metadata = {
    ...fields, folder, originalName, format, mimeType: file.mimetype,
    resourceType: document ? "document" : "image",
  };
  try {
    if (document) {
      await copyFile(file.path, destination, constants.COPYFILE_EXCL);
      return { ...metadata, size: file.size };
    }
    // Fully decode and re-encode to strip metadata and trailing payloads.
    const { width, height, size } = await image.decoder.rotate().toFile(destination);
    if (size > MAX_IMAGE_SIZE) throw new ApiError(413, "Processed image exceeds 5 MB");
    return { ...metadata, width, height, size };
  } catch (error) {
    if (error.code !== "EEXIST") await removeFile(destination);
    if (error instanceof ApiError || error.code) throw error;
    throw new ApiError(415, "Unable to decode this image");
  }
}
