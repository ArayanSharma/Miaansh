import * as bannerService from "./banner.service.js";

import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
	const banner = await bannerService.createBanner(
		req.body,
		req.admin._id
	);

	return res.status(201).json(
		new ApiResponse(
			201,
			banner,
			"Banner created successfully"
		)
	);
});

export const getAll = asyncHandler(async (req, res) => {
	const result = await bannerService.getAllBanners(
		req.validated.query
	);

	return res.status(200).json(
		new ApiResponse(
			200,
			result,
			"Banners fetched successfully"
		)
	);
});

export const getById = asyncHandler(async (req, res) => {
	const banner = await bannerService.getBannerById(
		req.validated.params.id
	);

	return res.status(200).json(
		new ApiResponse(
			200,
			banner,
			"Banner fetched successfully"
		)
	);
});

export const update = asyncHandler(async (req, res) => {
	const banner = await bannerService.updateBanner(
		req.validated.params.id,
		req.body,
		req.admin._id
	);

	return res.status(200).json(
		new ApiResponse(
			200,
			banner,
			"Banner updated successfully"
		)
	);
});

export const updateStatus = asyncHandler(
	async (req, res) => {
		const banner =
			await bannerService.updateBannerStatus(
				req.validated.params.id,
				req.body.status,
				req.admin._id
			);

		return res.status(200).json(
			new ApiResponse(
				200,
				banner,
				"Banner status updated successfully"
			)
		);
	}
);

export const remove = asyncHandler(async (req, res) => {
	await bannerService.deleteBanner(
		req.validated.params.id
	);

	return res.status(200).json(
		new ApiResponse(
			200,
			null,
			"Banner deleted successfully"
		)
	);
});

export const getPublic = asyncHandler(async (req, res) => {
	const banners = await bannerService.getPublicBanners(
		req.validated.query.placement
	);

	return res.status(200).json(
		new ApiResponse(
			200,
			banners,
			"Banners fetched successfully"
		)
	);
});
