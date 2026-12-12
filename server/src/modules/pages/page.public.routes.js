import { Router } from "express";
import * as pageController from "./page.controller.js";
import { pageSlugParamsSchema } from "./page.validator.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.get("/navigation", pageController.getNavigation);
router.get(
  "/:slug",
  validate(pageSlugParamsSchema, "params"),
  pageController.getPublicPage
);

export default router;
