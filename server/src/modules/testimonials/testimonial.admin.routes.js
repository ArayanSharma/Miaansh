import { Router } from "express";

import * as controller from "./testimonial.controller.js";

import {
  createTestimonialSchema,
  updateTestimonialSchema,
  testimonialParamsSchema,
  testimonialStatusSchema,
  testimonialFeaturedSchema,
  testimonialQuerySchema,
} from "./testimonial.validator.js";

import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.post("/", validate(createTestimonialSchema), controller.create);
router.get("/", validate(testimonialQuerySchema, "query"), controller.getAll);
router.get("/:id", validate(testimonialParamsSchema, "params"), controller.getById);
router.patch("/:id", validate(testimonialParamsSchema, "params"), validate(updateTestimonialSchema), controller.update);
router.patch("/:id/status", validate(testimonialParamsSchema, "params"), validate(testimonialStatusSchema), controller.updateStatus);
router.patch("/:id/featured", validate(testimonialParamsSchema, "params"), validate(testimonialFeaturedSchema), controller.updateFeatured);
router.delete("/:id", validate(testimonialParamsSchema, "params"), controller.remove);

export default router;
