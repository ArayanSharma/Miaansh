import mongoose from "mongoose";

import {
	BANNER_PLACEMENTS,
	BANNER_STATUS,
	MAX_BANNER_ORDER,
} from "./banner.constants.js";

import {
	BUTTON_VARIANTS,
	LINK_TARGETS,
} from "../sections/section.constants.js";

const buttonSchema = new mongoose.Schema(
	{
		label: {
			type: String,
			required: true,
			trim: true,
			maxlength: 80,
		},
		href: {
			type: String,
			required: true,
			maxlength: 500,
		},
		variant: {
			type: String,
			enum: Object.values(BUTTON_VARIANTS),
			default: BUTTON_VARIANTS.PRIMARY,
		},
		target: {
			type: String,
			enum: Object.values(LINK_TARGETS),
			default: LINK_TARGETS.SELF,
		},
	},
	{
		_id: false,
	}
);

const bannerSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			maxlength: 150,
		},
		placement: {
			type: String,
			enum: Object.values(BANNER_PLACEMENTS),
			required: true,
			default: BANNER_PLACEMENTS.HOME_HERO,
		},
		heading: {
			type: String,
			trim: true,
			maxlength: 200,
			default: "",
		},
		subheading: {
			type: String,
			trim: true,
			maxlength: 300,
			default: "",
		},
		description: {
			type: String,
			trim: true,
			maxlength: 2000,
			default: "",
		},
		desktopImage: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Media",
			required: true,
		},
		mobileImage: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Media",
			default: null,
		},
		foregroundImage: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Media",
			default: null,
		},
		buttons: {
			type: [buttonSchema],
			default: [],
			validate: {
				validator: (buttons) => buttons.length <= 3,
				message: "Maximum 3 buttons are allowed",
			},
		},
		status: {
			type: String,
			enum: Object.values(BANNER_STATUS),
			default: BANNER_STATUS.INACTIVE,
		},
		order: {
			type: Number,
			min: 0,
			max: MAX_BANNER_ORDER,
			default: 0,
		},
		startDate: {
			type: Date,
			default: null,
		},
		endDate: {
			type: Date,
			default: null,
		},
		createdBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Admin",
			required: true,
		},
		updatedBy: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Admin",
			default: null,
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

bannerSchema.index({
	placement: 1,
	status: 1,
	order: 1,
});

bannerSchema.index({
	desktopImage: 1,
});

bannerSchema.index({
	mobileImage: 1,
});

bannerSchema.index({ foregroundImage: 1 });

bannerSchema.index({
	createdAt: -1,
});

export const Banner = mongoose.models.Banner || mongoose.model("Banner", bannerSchema);
