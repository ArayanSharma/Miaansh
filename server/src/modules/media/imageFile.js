import { fileTypeFromBuffer } from "file-type";
import sharp from "sharp";
import { ApiError } from "../../common/utils/ApiError.js";
import { ALLOWED_IMAGE_TYPES } from "./media.constants.js";

const options = { limitInputPixels: 40_000_000, failOn: "error" };

export async function inspectImage(bytes, mimeType) {
  try {
    const type = await fileTypeFromBuffer(bytes);
    if (!ALLOWED_IMAGE_TYPES.includes(type?.mime) || type.mime !== mimeType) {
      throw new Error("Unexpected image format");
    }
    const decoder = sharp(bytes, options);
    const { width, height, pages } = await decoder.metadata();
    if (!width || !height || pages > 1) throw new Error("Expected a still image");
    return { decoder, format: type.ext, width, height };
  } catch {
    throw new ApiError(415, "Invalid, oversized or unsupported image");
  }
}
