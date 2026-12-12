import multer from "multer";
import { ApiError } from "../utils/ApiError.js";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_SIZE,
  MAX_FILES_PER_UPLOAD,
} from "../../modules/media/media.constants.js";

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
  if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    return callback(new ApiError(415, "Unsupported image type"), false);
  }
  return callback(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_IMAGE_SIZE,
    files: MAX_FILES_PER_UPLOAD,
    fields: 10,
    fieldSize: 4096,
    parts: 15,
  },
});

export const uploadSingleImage = upload.single("image");
export const uploadMultipleImages = upload.array("images", MAX_FILES_PER_UPLOAD);
