import { Router } from "express";

import * as controller from "./blog.controller.js";
import categoryRoutes from "./categories/category.public.routes.js";

import {
  publicBlogQuerySchema,
  blogSlugParamsSchema,
  relatedBlogQuerySchema,
} from "./blog.validator.js";

import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.get("/sitemap.xml", controller.sitemap);
router.use("/categories", categoryRoutes);

router.get("/", validate(publicBlogQuerySchema, "query"), controller.getPublic);

router.get(
  "/:slug/related",
  validate(blogSlugParamsSchema, "params"),
  validate(relatedBlogQuerySchema, "query"),
  controller.getRelated
);

router.get(
  "/:slug",
  validate(blogSlugParamsSchema, "params"),
  controller.getPublicBySlug
);

export default router;
