import { Router } from "express";

import * as controller from "./faq.controller.js";

import {
  createFaqSchema,
  updateFaqSchema,
  faqParamsSchema,
  faqStatusSchema,
  faqFeaturedSchema,
  faqQuerySchema,
} from "./faq.validator.js";

import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.post("/", validate(createFaqSchema), controller.create);
router.get("/", validate(faqQuerySchema, "query"), controller.getAll);
router.get("/:id", validate(faqParamsSchema, "params"), controller.getById);
router.patch("/:id", validate(faqParamsSchema, "params"), validate(updateFaqSchema), controller.update);
router.patch("/:id/status", validate(faqParamsSchema, "params"), validate(faqStatusSchema), controller.updateStatus);
router.patch("/:id/featured", validate(faqParamsSchema, "params"), validate(faqFeaturedSchema), controller.updateFeatured);
router.delete("/:id", validate(faqParamsSchema, "params"), controller.remove);

export default router;
