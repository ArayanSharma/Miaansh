import { randomUUID } from "node:crypto";
import multer from "multer";
import { ApiError } from "../utils/ApiError.js";
import { staging, removeFile } from "../../config/storage.js";
import {
  ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE, MAX_DOCUMENT_SIZE, MAX_FILES_PER_UPLOAD,
} from "../../modules/media/media.constants.js";

// Multipart fields can arrive after the file. Never choose a destination from req.body here.
const storage = multer.diskStorage({
  destination: (req, file, done) => done(null, staging),
  filename: (req, file, done) => done(null, randomUUID()),
});

function upload(field, types, fileSize, files = 1) {
  const parser = multer({
    storage,
    limits: { fileSize, files, fields: 10, fieldSize: 4096, parts: files + 11 },
    fileFilter(req, file, done) {
      if (!types.includes(file.mimetype)) return done(new ApiError(415, "Unsupported file type"));
      done(null, true);
    },
  });
  const parse = files === 1 ? parser.single(field) : parser.array(field, files);
  return (req, res, next) => {
    parse(req, res, error => {
      if (error) return next(error);
      const staged = req.files || (req.file ? [req.file] : []);
      // Also cover failed form validation and requests closed before reaching the service.
      const cleanup = () => Promise.all(staged.map(file => removeFile(file.path)));
      if (res.destroyed) return cleanup();
      res.once("close", cleanup);
      next();
    });
  };
}

export const uploadSingleImage = upload("image", ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE);
export const uploadMultipleImages = upload("images", ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE, MAX_FILES_PER_UPLOAD);
export const uploadDocument = upload("document", ["application/pdf"], MAX_DOCUMENT_SIZE);
