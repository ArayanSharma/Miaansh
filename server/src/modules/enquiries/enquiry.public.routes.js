import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import { create } from "./enquiry.controller.js";
import { createEnquirySchema } from "./enquiry.validator.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    statusCode: 429,
    success: false,
    message: "Too many enquiry submissions. Please try again later.",
  },
});

router.post("/", enquiryLimiter, validate(createEnquirySchema), create);

export default router;
