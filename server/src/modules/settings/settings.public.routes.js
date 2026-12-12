import { Router } from "express";

import { getPublic, getLegal } from "./settings.controller.js";

const router = Router();

router.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-cache");
  next();
});

router.get("/", getPublic);
router.get("/legal", getLegal);

export default router;
