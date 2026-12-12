import { Router } from "express";

import * as controller from "./gallery.controller.js";
import categoryRoutes from "./categories/category.admin.routes.js";

import {
  createGallerySchema,
  updateGallerySchema,
  bulkCreateGallerySchema,
  galleryParamsSchema,
  galleryQuerySchema,
  galleryStatusSchema,
  galleryFeaturedSchema,
} from "./gallery.validator.js";

import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.use("/categories", categoryRoutes);

router.post("/bulk", validate(bulkCreateGallerySchema), controller.bulkCreate);
router.post("/", validate(createGallerySchema), controller.create);
router.get("/", validate(galleryQuerySchema, "query"), controller.getAll);
router.get("/:id", validate(galleryParamsSchema, "params"), controller.getById);
router.patch("/:id", validate(galleryParamsSchema, "params"), validate(updateGallerySchema), controller.update);
router.patch("/:id/status", validate(galleryParamsSchema, "params"), validate(galleryStatusSchema), controller.updateStatus);
router.patch("/:id/featured", validate(galleryParamsSchema, "params"), validate(galleryFeaturedSchema), controller.updateFeatured);
router.delete("/:id", validate(galleryParamsSchema, "params"), controller.remove);

export default router;
