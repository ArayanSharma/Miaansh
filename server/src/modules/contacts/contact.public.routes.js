import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import { create } from "./contact.controller.js";
import { createContactSchema } from "./contact.validator.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    statusCode: 429,
    success: false,
    message: "Too many messages submitted. Please try again later.",
  },
});

router.post("/", contactLimiter, validate(createContactSchema), create);

export default router;
