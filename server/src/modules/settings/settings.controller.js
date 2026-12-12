import * as service from "./settings.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAdminSettings();
  return res.status(200).json(new ApiResponse(200, data, "Website settings fetched successfully"));
});

export const getGroup = asyncHandler(async (req, res) => {
  const data = await service.getSettingsGroup(req.validated.params.group);
  return res.status(200).json(new ApiResponse(200, data, "Settings group fetched successfully"));
});

export const updateGroup = asyncHandler(async (req, res) => {
  const data = await service.updateSettingsGroup(
    req.validated.params.group,
    req.body,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Website settings updated successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const data = await service.getPublicSettings();
  return res.status(200).json(new ApiResponse(200, data, "Public settings fetched successfully"));
});

export const getLegal = asyncHandler(async (req, res) => {
  const data = await service.getPublicLegalSettings();
  return res.status(200).json(new ApiResponse(200, data, "Legal information fetched successfully"));
});
