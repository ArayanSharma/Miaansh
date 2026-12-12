import * as service from "./faq.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const data = await service.createFaq(req.body, req.admin._id);
  return res.status(201).json(new ApiResponse(201, data, "FAQ created successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAllFaqs(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "FAQs fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const data = await service.getFaqById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, data, "FAQ fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const data = await service.updateFaq(req.validated.params.id, req.body, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "FAQ updated successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const data = await service.updateFaqStatus(req.validated.params.id, req.body.status, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "FAQ status updated successfully"));
});

export const updateFeatured = asyncHandler(async (req, res) => {
  const data = await service.updateFaqFeatured(req.validated.params.id, req.body.isFeatured, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "FAQ featured status updated successfully"));
});

export const remove = asyncHandler(async (req, res) => {
  await service.deleteFaq(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, null, "FAQ deleted successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const data = await service.getPublicFaqs(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "FAQs fetched successfully"));
});
