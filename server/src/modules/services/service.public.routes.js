import { Router } from "express";

import * as serviceController from "./service.controller.js";

import {
  publicServiceQuerySchema,
  serviceSlugParamsSchema,
} from "./service.validator.js";

import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.get("/sitemap.xml", serviceController.sitemap);

router.get(
  "/",
  validate(publicServiceQuerySchema, "query"),
  serviceController.getPublic
);

router.get(
  "/:slug",
  validate(serviceSlugParamsSchema, "params"),
  serviceController.getPublicBySlug
);

export default router;
