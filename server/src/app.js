import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

import { webOrigins } from "./config/env.js";
import { mediaUrl } from "./config/storage.js";
import { publicImage } from "./modules/media/media.delivery.js";
import apiRoutes from "./routes/index.js";
import { notFound } from "./common/middlewares/notFound.middleware.js";
import { errorHandler } from "./common/middlewares/error.middleware.js";

const app = express();

app.set("json replacer", mediaUrl);
app.disable("x-powered-by");
app.use(helmet());

app.use(cors({
  origin: Object.values(webOrigins),
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"],
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: "Too many requests. Please try again later.",
  },
});

app.use(["/api/v1/admin", "/api/v1/auth"], (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

app.get("/uploads/:folder/:filename", publicImage);
app.use("/api", limiter);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Miaansh Aviation API",
    version: "1.0.0",
  });
});

app.use("/api/v1", apiRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
