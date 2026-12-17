import { env } from "../../config/env.js";

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal server error";
  let errors = err.errors || [];

  // Parser messages can contain fragments of the submitted credentials or form.
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid request body";
    errors = [];
  }

  if (err.name === "MulterError") {
    statusCode = 400;

    switch (err.code) {
      case "LIMIT_FILE_SIZE":
        statusCode = 413;
        message = "Image size must not exceed 5 MB";
        break;
      case "LIMIT_FILE_COUNT":
        message = "Maximum 5 images are allowed";
        break;
      case "LIMIT_UNEXPECTED_FILE":
        message = "Unexpected file field or too many files";
        break;
      default:
        message = "File upload failed";
    }
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
    errors = [];
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
    errors = Object.values(err.errors).map((error) => error.message);
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = "Resource already exists";
    errors = [];
  }

  if (!Number.isInteger(statusCode) || statusCode < 400 || statusCode > 599) {
    statusCode = 500;
  }

  const isProduction = env.NODE_ENV === "production";

  if (statusCode >= 500) {
    console.error("API request failed", {
      statusCode,
      method: req.method,
      route: req.route?.path,
    });
  }

  return res.status(statusCode).json({
    success: false,
    statusCode,
    message: isProduction && statusCode >= 500 ? "Internal server error" : message,
    errors: isProduction && statusCode >= 500 ? [] : errors,
    ...(env.NODE_ENV === "development" && err.type !== "entity.parse.failed" && { stack: err.stack }),
  });
};
