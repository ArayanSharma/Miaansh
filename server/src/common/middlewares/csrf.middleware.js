import { webOrigins } from "../../config/env.js";
import { ApiError } from "../utils/ApiError.js";

export const csrfProtection = (req, res, next) => {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (safeMethods.includes(req.method)) {
    return next();
  }

  const origin = req.get("Origin");

  if (origin !== webOrigins.admin) {
    return next(new ApiError(403, "Request origin is not allowed"));
  }

  return next();
};
