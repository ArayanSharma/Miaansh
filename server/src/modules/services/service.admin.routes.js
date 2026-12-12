import { Router } from "express";

import * as serviceController from "./service.controller.js";

import {
  createServiceSchema,
  updateServiceSchema,
  serviceParamsSchema,
  serviceQuerySchema,
  serviceStatusSchema,
  serviceFeaturedSchema,
} from "./service.validator.js";

import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.post("/", validate(createServiceSchema), serviceController.create);

router.get("/", validate(serviceQuerySchema, "query"), serviceController.getAll);

router.get("/:id", validate(serviceParamsSchema, "params"), serviceController.getById);

router.patch(
  "/:id",
  validate(serviceParamsSchema, "params"),
  validate(updateServiceSchema),
  serviceController.update
);

router.patch(
  "/:id/status",
  validate(serviceParamsSchema, "params"),
  validate(serviceStatusSchema),
  serviceController.updateStatus
);

router.patch(
  "/:id/featured",
  validate(serviceParamsSchema, "params"),
  validate(serviceFeaturedSchema),
  serviceController.updateFeatured
);

router.delete(
  "/:id",
  validate(serviceParamsSchema, "params"),
  serviceController.remove
);

export default router;
