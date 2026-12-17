import * as pageService from "./page.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const getAll = asyncHandler(async (req, res) => {
  const result = await pageService.getAllPages(req.validated.query);
  return res.status(200).json(new ApiResponse(200, result, "Pages fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const page = await pageService.getPageById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, page, "Page fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const page = await pageService.updatePage(
    req.validated.params.id,
    req.body,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, page, "Page updated successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const page = await pageService.updatePageStatus(
    req.validated.params.id,
    req.body.status,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, page, "Page status updated successfully"));
});

export const getPublicPage = asyncHandler(async (req, res) => {
  const page = await pageService.getPublishedPage(req.validated.params.slug);
  return res.status(200).json(new ApiResponse(200, page, "Page fetched successfully"));
});

export const getNavigation = asyncHandler(async (req, res) => {
  const pages = await pageService.getNavigationPages(req.query.includeHidden === "true");
  return res.status(200).json(new ApiResponse(200, pages, "Navigation fetched successfully"));
});
