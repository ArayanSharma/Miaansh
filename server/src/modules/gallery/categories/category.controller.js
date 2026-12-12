import * as categoryService from "./category.service.js";
import { ApiResponse } from "../../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.body, req.admin._id);
  return res.status(201).json(new ApiResponse(201, category, "Gallery category created successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const result = await categoryService.getAllCategories(req.validated.query);
  return res.status(200).json(new ApiResponse(200, result, "Gallery categories fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const category = await categoryService.getCategoryById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, category, "Gallery category fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategory(req.validated.params.id, req.body, req.admin._id);
  return res.status(200).json(new ApiResponse(200, category, "Gallery category updated successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategoryStatus(req.validated.params.id, req.body.status, req.admin._id);
  return res.status(200).json(new ApiResponse(200, category, "Category status updated successfully"));
});

export const remove = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, null, "Gallery category deleted successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const categories = await categoryService.getPublicCategories();
  return res.status(200).json(new ApiResponse(200, categories, "Gallery categories fetched successfully"));
});
