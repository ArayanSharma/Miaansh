import { Router } from "express";

import { getPublic } from "./faq.controller.js";
import { publicFaqQuerySchema } from "./faq.validator.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.get("/", validate(publicFaqQuerySchema, "query"), getPublic);

export default router;
