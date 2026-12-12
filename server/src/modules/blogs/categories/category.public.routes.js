import { Router } from "express";
import { getPublic } from "./category.controller.js";

const router = Router();
router.get("/", getPublic);

export default router;
