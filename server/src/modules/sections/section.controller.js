import * as sectionService from "./section.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const getByPage = asyncHandler(async (req, res) => {
  const result = await sectionService.getSectionsByPage(req.validated.params.pageId, req.validated.query);
  return res.status(200).json(new ApiResponse(200, result, "Sections fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const section = await sectionService.getSectionById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, section, "Section fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const section = await sectionService.updateSection(req.validated.params.id, req.body, req.admin._id);
  return res.status(200).json(new ApiResponse(200, section, "Section updated successfully"));
});

export const updateVisibility = asyncHandler(async (req, res) => {
  const section = await sectionService.updateSectionVisibility(req.validated.params.id, req.body.isVisible, req.admin._id);
  return res.status(200).json(new ApiResponse(200, section, "Section visibility updated successfully"));
});

export const reorder = asyncHandler(async (req, res) => {
  const result = await sectionService.reorderSections(req.validated.params.pageId, req.body.sections, req.admin._id);
  return res.status(200).json(new ApiResponse(200, result, "Sections reordered successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const result = await sectionService.getPublicSections(req.validated.params.slug);
  return res.status(200).json(new ApiResponse(200, result, "Sections fetched successfully"));
});
