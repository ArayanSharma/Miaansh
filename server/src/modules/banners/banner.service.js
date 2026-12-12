import { Banner } from "./banner.model.js";
import { Page } from "../pages/page.model.js";
import { Section } from "../sections/section.model.js";

import {
	PAGE_KEYS,
	PAGE_STATUS,
} from "../pages/page.constants.js";

import {
	BANNER_STATUS,
	BANNER_PLACEMENTS,
} from "./banner.constants.js";

import { ApiError } from "../../common/utils/ApiError.js";

import {
	validateMediaReferences,
} from "../media/media.reference.js";

const mediaFields = "url altText width height format";

const populateBannerMedia = (query) => {
	return query
		.populate("desktopImage", mediaFields)
		.populate("mobileImage", mediaFields)
		.populate("foregroundImage", mediaFields);
};

const escapeRegex = (value) => {
	return value.replace(
		/[.*+?^${}()|[\]\\]/g,
		"\\$&"
	);
};

const validateSchedule = (startDate, endDate) => {
	if (
		startDate &&
		endDate &&
		startDate >= endDate
	) {
		throw new ApiError(
			400,
			"End date must be after start date"
		);
	}
};

export const createBanner = async (
	data,
	adminId
) => {
	await validateMediaReferences([
		data.desktopImage,
		data.mobileImage,
		data.foregroundImage,
	]);

	validateSchedule(
		data.startDate,
		data.endDate
	);

	const banner = await Banner.create({
		...data,
		createdBy: adminId,
		updatedBy: adminId,
	});

	return getBannerById(banner._id);
};

export const getAllBanners = async ({
	page,
	limit,
	search,
	placement,
	status,
	sort,
}) => {
	const filter = {};

	if (placement) {
		filter.placement = placement;
	}

	if (status) {
		filter.status = status;
	}

	if (search) {
		const regex = new RegExp(
			escapeRegex(search),
			"i"
		);

		filter.$or = [
			{ name: regex },
			{ heading: regex },
			{ description: regex },
		];
	}

	const sortOptions = {
		order: { order: 1, _id: 1 },
		newest: { createdAt: -1, _id: -1 },
		oldest: { createdAt: 1, _id: 1 },
	};

	const skip = (page - 1) * limit;

	const [banners, total] = await Promise.all([
		populateBannerMedia(
			Banner.find(filter)
		)
			.sort(sortOptions[sort])
			.skip(skip)
			.limit(limit)
			.lean(),

		Banner.countDocuments(filter),
	]);

	return {
		items: banners,
		pagination: {
			page,
			limit,
			total,
			totalPages: Math.ceil(total / limit),
			hasNextPage: page * limit < total,
			hasPreviousPage: page > 1,
		},
	};
};

export const getBannerById = async (id) => {
	const banner = await populateBannerMedia(
		Banner.findById(id)
	).lean();

	if (!banner) {
		throw new ApiError(404, "Banner not found");
	}

	return banner;
};

export const updateBanner = async (
	id,
	data,
	adminId
) => {
	const existingBanner = await Banner.findById(id);

	if (!existingBanner) {
		throw new ApiError(404, "Banner not found");
	}

	await validateMediaReferences([
		data.desktopImage,
		data.mobileImage,
		data.foregroundImage,
	]);

	const startDate =
		data.startDate !== undefined
			? data.startDate
			: existingBanner.startDate;

	const endDate =
		data.endDate !== undefined
			? data.endDate
			: existingBanner.endDate;

	validateSchedule(startDate, endDate);

	const banner = await populateBannerMedia(
		Banner.findOneAndUpdate(
			{
				_id: id,
				updatedAt: existingBanner.updatedAt,
			},
			{
				$set: {
					...data,
					updatedBy: adminId,
				},
			},
			{
				new: true,
				runValidators: true,
			}
		)
	).lean();

	if (!banner) {
		throw new ApiError(
			409,
			"Banner was modified. Refresh and try again."
		);
	}

	return banner;
};

export const updateBannerStatus = async (
	id,
	status,
	adminId
) => {
	return updateBanner(
		id,
		{ status },
		adminId
	);
};

export const deleteBanner = async (id) => {
	const banner = await Banner.findByIdAndDelete(id);

	if (!banner) {
		throw new ApiError(404, "Banner not found");
	}
};

export const getPublicBanners = async (placement) => {
	if (placement === BANNER_PLACEMENTS.HOME_HERO) {
		const homePage = await Page.findOne({
			pageKey: PAGE_KEYS.HOME,
			status: PAGE_STATUS.PUBLISHED,
		}).select("_id").lean();

		if (!homePage) {
			return [];
		}

		const heroVisible = await Section.exists({
			page: homePage._id,
			sectionKey: "hero",
			isVisible: true,
		});

		if (!heroVisible) {
			return [];
		}
	}

	const now = new Date();

	const filter = {
		placement,
		status: BANNER_STATUS.ACTIVE,
		$and: [
			{
				$or: [
					{ startDate: null },
					{ startDate: { $lte: now } },
				],
			},
			{
				$or: [
					{ endDate: null },
					{ endDate: { $gt: now } },
				],
			},
		],
	};

	const banners = await populateBannerMedia(
		Banner.find(filter).select(
			"heading subheading description desktopImage mobileImage foregroundImage buttons order placement"
		)
	)
		.sort({ order: 1, _id: 1 })
		.lean();

	return banners.filter(
		(banner) => Boolean(banner.desktopImage)
	);
};
