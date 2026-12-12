import { z } from "zod";

import {
	BANNER_PLACEMENTS,
	BANNER_STATUS,
	BANNER_SORT_OPTIONS,
	MAX_BANNER_ORDER,
} from "./banner.constants.js";

import {
	objectIdSchema,
	headingSchema,
	subheadingSchema,
	buttonsSchema,
	buttonSchema,
} from "../sections/schemas/common.schema.js";

const placementSchema = z.enum(
	Object.values(BANNER_PLACEMENTS)
);

const statusSchema = z.enum(
	Object.values(BANNER_STATUS)
);

const dateSchema = z
	.string()
	.datetime({ offset: true })
	.transform((value) => new Date(value))
	.nullable();

const bannerFields = z.object({
	name: z.string().trim().min(1).max(150),
	placement: placementSchema,
	heading: headingSchema,
	subheading: subheadingSchema,
	description: z
		.string()
		.trim()
		.max(2000)
		.default(""),
	desktopImage: objectIdSchema,
	mobileImage: objectIdSchema
		.nullable()
		.default(null),
	foregroundImage: objectIdSchema.nullable().default(null),
	buttons: buttonsSchema,
	status: statusSchema.default(
		BANNER_STATUS.INACTIVE
	),
	order: z
		.number()
		.int()
		.min(0)
		.max(MAX_BANNER_ORDER)
		.default(0),
	startDate: dateSchema.default(null),
	endDate: dateSchema.default(null),
}).strict();

export const createBannerSchema = bannerFields
	.superRefine((data, ctx) => {
		if (
			data.startDate &&
			data.endDate &&
			data.startDate >= data.endDate
		) {
			ctx.addIssue({
				code: "custom",
				path: ["endDate"],
				message: "End date must be after start date",
			});
		}
	});

export const updateBannerSchema = z.object({
	name: z.string().trim().min(1).max(150).optional(),
	placement: placementSchema.optional(),
	heading: z.string().trim().max(200).optional(),
	subheading: z.string().trim().max(300).optional(),
	description: z.string().trim().max(2000).optional(),
	desktopImage: objectIdSchema.optional(),
	mobileImage: objectIdSchema.nullable().optional(),
	foregroundImage: objectIdSchema.nullable().optional(),
	buttons: z.array(buttonSchema).max(3).optional(),
	status: statusSchema.optional(),
	order: z
		.number()
		.int()
		.min(0)
		.max(MAX_BANNER_ORDER)
		.optional(),
	startDate: dateSchema.optional(),
	endDate: dateSchema.optional(),
})
	.strict()
	.refine(
		(data) => Object.keys(data).length > 0,
		"At least one field is required"
	)
	.superRefine((data, ctx) => {
		if (
			data.startDate &&
			data.endDate &&
			data.startDate >= data.endDate
		) {
			ctx.addIssue({
				code: "custom",
				path: ["endDate"],
				message: "End date must be after start date",
			});
		}
	});

export const bannerParamsSchema = z.object({
	id: objectIdSchema,
});

export const bannerStatusSchema = z.object({
	status: statusSchema,
}).strict();

export const bannerQuerySchema = z.object({
	page: z.coerce
		.number()
		.int()
		.min(1)
		.max(10000)
		.default(1),
	limit: z.coerce
		.number()
		.int()
		.min(1)
		.max(100)
		.default(20),
	search: z.string().trim().max(100).default(""),
	placement: placementSchema.optional(),
	status: statusSchema.optional(),
	sort: z.enum(
		Object.values(BANNER_SORT_OPTIONS)
	).default(BANNER_SORT_OPTIONS.ORDER),
}).strict();

export const publicBannerQuerySchema = z.object({
	placement: placementSchema.default(
		BANNER_PLACEMENTS.HOME_HERO
	),
}).strict();
