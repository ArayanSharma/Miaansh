import { fileTypeFromBuffer } from "file-type";
import cloudinary from "../../config/cloudinary.js";
import { env } from "../../config/env.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { ALLOWED_IMAGE_TYPES, MEDIA_FOLDERS } from "./media.constants.js";

export const validateImageBuffer = async (file) => {
  if (!file?.buffer?.length) {
    throw new ApiError(400, "Image is required");
  }

  const detectedType = await fileTypeFromBuffer(file.buffer);

  if (!detectedType || !ALLOWED_IMAGE_TYPES.includes(detectedType.mime)) {
    throw new ApiError(415, "Invalid image file");
  }

  if (detectedType.mime !== file.mimetype) {
    throw new ApiError(415, "Image type mismatch");
  }

  return detectedType;
};

export const uploadToCloudinary = (buffer, folder = MEDIA_FOLDERS.GENERAL) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `${env.CLOUDINARY_FOLDER}/${folder}`,
        resource_type: "image",
        use_filename: false,
        unique_filename: true,
        overwrite: false,
        allowed_formats: ["jpg", "jpeg", "png", "webp", "avif"],
      },
      (error, result) => {
        if (error || !result) {
          return reject(new ApiError(502, "Image upload to cloud storage failed"));
        }
        return resolve(result);
      }
    );

    stream.on("error", () => {
      reject(new ApiError(502, "Image upload stream failed"));
    });

    stream.end(buffer);
  });
};

export const deleteFromCloudinary = async (publicId) => {
  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
    invalidate: true,
  });

  if (!["ok", "not found"].includes(result.result)) {
    throw new ApiError(502, "Image deletion from cloud storage failed");
  }

  return result;
};
