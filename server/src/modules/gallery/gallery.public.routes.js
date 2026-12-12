import { Router } from "express";

import * as controller from "./gallery.controller.js";
import categoryRoutes from "./categories/category.public.routes.js";

import {
  publicGalleryQuerySchema,
  galleryParamsSchema,
} from "./gallery.validator.js";

import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use("/categories", categoryRoutes);
router.get("/", validate(publicGalleryQuerySchema, "query"), controller.getPublic);
router.get("/:id", validate(galleryParamsSchema, "params"), controller.getPublicById);

export default router;
