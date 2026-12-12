import { Router } from "express";

import * as controller from "./settings.controller.js";
import { settingsGroupParamsSchema } from "./settings.validator.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

router.get("/", controller.getAll);
router.get("/:group", validate(settingsGroupParamsSchema, "params"), controller.getGroup);
router.patch("/:group", validate(settingsGroupParamsSchema, "params"), controller.updateGroup);

export default router;
