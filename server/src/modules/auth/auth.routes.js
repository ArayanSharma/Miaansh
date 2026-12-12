import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import * as authController from "./auth.controller.js";
import {
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
} from "./auth.validator.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: "Too many login attempts. Try again later.",
  },
});

const passwordChangeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: "Too many password change attempts. Try again later.",
  },
});

router.use(csrfProtection);

router.post("/login", loginLimiter, validate(loginSchema), authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", authController.logout);

router.get("/me", authenticate, authController.getMe);
router.patch("/profile", authenticate, validate(updateProfileSchema), authController.updateProfile);
router.patch("/change-password", authenticate, passwordChangeLimiter, validate(changePasswordSchema), authController.changePassword);

export default router;
