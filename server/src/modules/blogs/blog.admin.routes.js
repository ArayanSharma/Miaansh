import { Router } from "express";

import * as controller from "./blog.controller.js";
import categoryRoutes from "./categories/category.admin.routes.js";

import {
  createBlogSchema,
  updateBlogSchema,
  blogParamsSchema,
  blogStatusSchema,
  blogFeaturedSchema,
  blogQuerySchema,
} from "./blog.validator.js";

import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.use("/categories", categoryRoutes);

router.post("/", validate(createBlogSchema), controller.create);
router.get("/", validate(blogQuerySchema, "query"), controller.getAll);
router.get("/:id", validate(blogParamsSchema, "params"), controller.getById);
router.patch("/:id", validate(blogParamsSchema, "params"), validate(updateBlogSchema), controller.update);
router.patch("/:id/status", validate(blogParamsSchema, "params"), validate(blogStatusSchema), controller.updateStatus);
router.patch("/:id/featured", validate(blogParamsSchema, "params"), validate(blogFeaturedSchema), controller.updateFeatured);
router.delete("/:id", validate(blogParamsSchema, "params"), controller.remove);

export default router;
