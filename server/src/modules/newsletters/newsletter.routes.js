import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { csrfProtection } from "../../common/middlewares/csrf.middleware.js";
import { validate } from "../../common/middlewares/validate.middleware.js";
import * as controller from "./newsletter.controller.js";
import * as schema from "./newsletter.validator.js";

export const publicNewsletter = Router();
export const adminNewsletter = Router();

publicNewsletter.post("/subscribe", rateLimit({
  windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: "draft-7", legacyHeaders: false,
}), validate(schema.subscription), controller.subscribe);

adminNewsletter.use(authenticate, csrfProtection, (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
adminNewsletter.get("/", validate(schema.listQuery, "query"), controller.list);
adminNewsletter.get("/export", validate(schema.filters, "query"), controller.exportCsv);
adminNewsletter.patch("/:id/status", validate(schema.subscriberId, "params"), validate(schema.optOut), controller.unsubscribe);
