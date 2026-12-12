import { Router } from "express";
import mongoose from "mongoose";

import { ApiResponse } from "../common/utils/ApiResponse.js";
import authRoutes from "../modules/auth/auth.routes.js";
import adminRoutes from "./admin.routes.js";
import publicRoutes from "./public.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  const statusCode = isConnected ? 200 : 503;

  return res.status(statusCode).json(
    new ApiResponse(
      statusCode,
      {
        service: "Miaansh Aviation API",
        database: isConnected ? "connected" : "disconnected",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
      },
      isConnected
        ? "Server is running successfully"
        : "Database is unavailable"
    )
  );
});

router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);
router.use("/", publicRoutes);

export default router;
