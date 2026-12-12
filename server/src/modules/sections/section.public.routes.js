import { Router } from "express";
import * as sectionController from "./section.controller.js";
import { sectionSlugParamsSchema } from "./section.validator.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();
router.get("/:slug/sections", validate(sectionSlugParamsSchema, "params"), sectionController.getPublic);
export default router;
