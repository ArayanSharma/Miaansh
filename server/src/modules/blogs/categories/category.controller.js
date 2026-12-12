import * as service from "./category.service.js";
import { ApiResponse } from "../../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const data = await service.createCategory(req.body, req.admin._id);
  return res.status(201).json(new ApiResponse(201, data, "Blog category created successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAllCategories(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "Blog categories fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const data = await service.getCategoryById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, data, "Blog category fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const data = await service.updateCategory(req.validated.params.id, req.body, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "Blog category updated successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const data = await service.updateCategoryStatus(req.validated.params.id, req.body.status, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "Category status updated successfully"));
});

export const remove = asyncHandler(async (req, res) => {
  await service.deleteCategory(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, null, "Blog category deleted successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const data = await service.getPublicCategories();
  return res.status(200).json(new ApiResponse(200, data, "Blog categories fetched successfully"));
});
