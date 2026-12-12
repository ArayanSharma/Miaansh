import { Router } from "express";

import * as controller from "./contact.controller.js";

import {
  contactParamsSchema,
  contactQuerySchema,
  contactStatusSchema,
  contactNoteSchema,
  contactReadSchema,
  contactArchiveSchema,
  contactExportSchema,
} from "./contact.validator.js";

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

router.get("/", validate(contactQuerySchema, "query"), controller.getAll);
router.get("/stats", controller.getStats);
router.get("/export", validate(contactExportSchema, "query"), controller.exportCsv);
router.get("/:id", validate(contactParamsSchema, "params"), controller.getById);
router.patch("/:id/status", validate(contactParamsSchema, "params"), validate(contactStatusSchema), controller.updateStatus);
router.post("/:id/notes", validate(contactParamsSchema, "params"), validate(contactNoteSchema), controller.addNote);
router.patch("/:id/read", validate(contactParamsSchema, "params"), validate(contactReadSchema), controller.updateRead);
router.patch("/:id/archive", validate(contactParamsSchema, "params"), validate(contactArchiveSchema), controller.updateArchive);

export default router;
