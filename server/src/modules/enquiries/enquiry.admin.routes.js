import { Router } from "express";

import * as controller from "./enquiry.controller.js";

import {
  enquiryParamsSchema,
  enquiryQuerySchema,
  enquiryStatusSchema,
  enquiryNoteSchema,
  enquiryReadSchema,
  enquiryArchiveSchema,
  enquiryExportSchema,
} from "./enquiry.validator.js";

import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

router.get("/", validate(enquiryQuerySchema, "query"), controller.getAll);
router.get("/stats", controller.getStats);
router.get("/export", validate(enquiryExportSchema, "query"), controller.exportCsv);
router.get("/:id", validate(enquiryParamsSchema, "params"), controller.getById);
router.patch("/:id/status", validate(enquiryParamsSchema, "params"), validate(enquiryStatusSchema), controller.updateStatus);
router.post("/:id/notes", validate(enquiryParamsSchema, "params"), validate(enquiryNoteSchema), controller.addNote);
router.patch("/:id/read", validate(enquiryParamsSchema, "params"), validate(enquiryReadSchema), controller.updateRead);
router.patch("/:id/archive", validate(enquiryParamsSchema, "params"), validate(enquiryArchiveSchema), controller.updateArchive);

export default router;
