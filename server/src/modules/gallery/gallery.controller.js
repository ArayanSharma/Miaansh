import * as galleryService from "./gallery.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const item = await galleryService.createGallery(req.body, req.admin._id);
  return res.status(201).json(new ApiResponse(201, item, "Gallery item created successfully"));
});

export const bulkCreate = asyncHandler(async (req, res) => {
  const result = await galleryService.bulkCreateGallery(req.body.items, req.admin._id);
  return res.status(201).json(new ApiResponse(201, result, "Gallery items created successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const result = await galleryService.getAllGallery(req.validated.query);
  return res.status(200).json(new ApiResponse(200, result, "Gallery fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const item = await galleryService.getGalleryById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, item, "Gallery item fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const item = await galleryService.updateGallery(req.validated.params.id, req.body, req.admin._id);
  return res.status(200).json(new ApiResponse(200, item, "Gallery item updated successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const item = await galleryService.updateGalleryStatus(req.validated.params.id, req.body.status, req.admin._id);
  return res.status(200).json(new ApiResponse(200, item, "Gallery status updated successfully"));
});

export const updateFeatured = asyncHandler(async (req, res) => {
  const item = await galleryService.updateGalleryFeatured(req.validated.params.id, req.body.isFeatured, req.admin._id);
  return res.status(200).json(new ApiResponse(200, item, "Gallery featured status updated successfully"));
});

export const remove = asyncHandler(async (req, res) => {
  await galleryService.deleteGallery(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, null, "Gallery item deleted successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const result = await galleryService.getPublicGallery(req.validated.query);
  return res.status(200).json(new ApiResponse(200, result, "Gallery fetched successfully"));
});

export const getPublicById = asyncHandler(async (req, res) => {
  const item = await galleryService.getPublicGalleryById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, item, "Gallery item fetched successfully"));
});
