import { Router } from "express";

import * as bannerController from "./banner.controller.js";

import {
	createBannerSchema,
	updateBannerSchema,
	bannerParamsSchema,
	bannerStatusSchema,
	bannerQuerySchema,
} from "./banner.validator.js";

import {
	authenticate,
} from "../../common/middlewares/auth.middleware.js";

import {
	csrfProtection,
} from "../../common/middlewares/csrf.middleware.js";

import {
	validate,
} from "../../common/middlewares/validate.middleware.js";

const router = Router();

router.use(authenticate);
router.use(csrfProtection);

router.post(
	"/",
	validate(createBannerSchema),
	bannerController.create
);

router.get(
	"/",
	validate(bannerQuerySchema, "query"),
	bannerController.getAll
);

router.get(
	"/:id",
	validate(bannerParamsSchema, "params"),
	bannerController.getById
);

router.patch(
	"/:id",
	validate(bannerParamsSchema, "params"),
	validate(updateBannerSchema),
	bannerController.update
);

router.patch(
	"/:id/status",
	validate(bannerParamsSchema, "params"),
	validate(bannerStatusSchema),
	bannerController.updateStatus
);

router.delete(
	"/:id",
	validate(bannerParamsSchema, "params"),
	bannerController.remove
);

export default router;
