import { Router } from "express";

import * as bannerController from "./banner.controller.js";

import {
	publicBannerQuerySchema,
} from "./banner.validator.js";

import {
	validate,
} from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.get(
	"/",
	validate(publicBannerQuerySchema, "query"),
	bannerController.getPublic
);

export default router;
