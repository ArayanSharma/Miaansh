import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import { privateDocument } from "./media.delivery.js";
import * as mediaController from "./media.controller.js";
import {
  uploadMediaSchema,
  documentSchema,
  updateMediaSchema,
  mediaQuerySchema,
  mediaParamsSchema,
} from "./media.validator.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";
import {
  uploadDocument,
  uploadSingleImage,
  uploadMultipleImages,
} from "../../common/middlewares/upload.middleware.js";

const router = Router();

const uploadLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: "Too many upload requests",
  },
});

router.use(authenticate);
router.use(csrfProtection);

router.post(
  "/upload",
  uploadLimiter,
  uploadSingleImage,
  validate(uploadMediaSchema),
  mediaController.upload
);

router.post(
  "/upload-multiple",
  uploadLimiter,
  uploadMultipleImages,
  validate(uploadMediaSchema),
  mediaController.uploadMultiple
);

router.post("/documents", uploadLimiter, uploadDocument, validate(documentSchema), mediaController.upload);
router.get("/:id/file", validate(mediaParamsSchema, "params"), privateDocument);
router.patch("/:id/replace-document", uploadLimiter, validate(mediaParamsSchema, "params"),
  uploadDocument, mediaController.replace);

router.get("/", validate(mediaQuerySchema, "query"), mediaController.getAll);

router.get(
  "/:id",
  validate(mediaParamsSchema, "params"),
  mediaController.getById
);

router.patch(
  "/:id",
  validate(mediaParamsSchema, "params"),
  validate(updateMediaSchema),
  mediaController.update
);

router.patch(
  "/:id/replace",
  uploadLimiter,
  validate(mediaParamsSchema, "params"),
  uploadSingleImage,
  mediaController.replace
);

router.delete(
  "/:id",
  validate(mediaParamsSchema, "params"),
  mediaController.remove
);

export default router;
