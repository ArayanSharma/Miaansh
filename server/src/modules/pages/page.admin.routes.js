import { Router } from "express";
import * as pageController from "./page.controller.js";
import {
  updatePageSchema,
  updatePageStatusSchema,
  pageParamsSchema,
  pageQuerySchema,
} from "./page.validator.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.get("/", validate(pageQuerySchema, "query"), pageController.getAll);
router.get("/:id", validate(pageParamsSchema, "params"), pageController.getById);
router.patch(
  "/:id",
  validate(pageParamsSchema, "params"),
  validate(updatePageSchema),
  pageController.update
);
router.patch(
  "/:id/status",
  validate(pageParamsSchema, "params"),
  validate(updatePageStatusSchema),
  pageController.updateStatus
);

export default router;
