import { Router } from "express";

import * as controller from "./category.controller.js";

import {
  createCategorySchema,
  updateCategorySchema,
  categoryParamsSchema,
  categoryStatusSchema,
  categoryQuerySchema,
} from "./category.validator.js";

import { validate } from "../../../common/middlewares/validate.middleware.js";

const router = Router();

router.post("/", validate(createCategorySchema), controller.create);
router.get("/", validate(categoryQuerySchema, "query"), controller.getAll);
router.get("/:id", validate(categoryParamsSchema, "params"), controller.getById);
router.patch("/:id", validate(categoryParamsSchema, "params"), validate(updateCategorySchema), controller.update);
router.patch("/:id/status", validate(categoryParamsSchema, "params"), validate(categoryStatusSchema), controller.updateStatus);
router.delete("/:id", validate(categoryParamsSchema, "params"), controller.remove);

export default router;
