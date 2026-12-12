import { Router } from "express";
import * as sectionController from "./section.controller.js";
import {
  sectionParamsSchema,
  sectionPageParamsSchema,
  updateSectionSchema,
  sectionVisibilitySchema,
  sectionQuerySchema,
  reorderSectionsSchema,
} from "./section.validator.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();
router.use(authenticate);
router.use(csrfProtection);

router.get("/page/:pageId", validate(sectionPageParamsSchema, "params"), validate(sectionQuerySchema, "query"), sectionController.getByPage);
router.patch("/page/:pageId/reorder", validate(sectionPageParamsSchema, "params"), validate(reorderSectionsSchema), sectionController.reorder);
router.get("/:id", validate(sectionParamsSchema, "params"), sectionController.getById);
router.patch("/:id", validate(sectionParamsSchema, "params"), validate(updateSectionSchema), sectionController.update);
router.patch("/:id/visibility", validate(sectionParamsSchema, "params"), validate(sectionVisibilitySchema), sectionController.updateVisibility);

export default router;
