import { Router } from "express";

import { getPublic } from "./testimonial.controller.js";
import { publicTestimonialQuerySchema } from "./testimonial.validator.js";
import { validate } from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.get("/", validate(publicTestimonialQuerySchema, "query"), getPublic);

export default router;
