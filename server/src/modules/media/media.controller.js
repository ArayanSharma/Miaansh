import * as mediaService from "./media.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const upload = asyncHandler(async (req, res) => {
  const media = await mediaService.uploadMedia(req.file, req.body, req.admin._id);
  return res.status(201).json(
    new ApiResponse(201, media, "File uploaded successfully")
  );
});

export const uploadMultiple = asyncHandler(async (req, res) => {
  const media = await mediaService.uploadMultipleMedia(req.files, req.body, req.admin._id);
  return res.status(201).json(
    new ApiResponse(201, media, "Images uploaded successfully")
  );
});

export const getAll = asyncHandler(async (req, res) => {
  const result = await mediaService.getAllMedia(req.validated.query);
  return res.status(200).json(
    new ApiResponse(200, result, "Media fetched successfully")
  );
});

export const getById = asyncHandler(async (req, res) => {
  const media = await mediaService.getMediaById(req.validated.params.id);
  return res.status(200).json(
    new ApiResponse(200, media, "Media fetched successfully")
  );
});

export const update = asyncHandler(async (req, res) => {
  const media = await mediaService.updateMedia(
    req.validated.params.id,
    req.body
  );
  return res.status(200).json(
    new ApiResponse(200, media, "Media updated successfully")
  );
});

export const replace = asyncHandler(async (req, res) => {
  const media = await mediaService.replaceMedia(
    req.validated.params.id,
    req.file,
    req.file?.fieldname === "document" ? "document" : "image"
  );
  return res.status(200).json(
    new ApiResponse(200, media, "File replaced successfully")
  );
});

export const remove = asyncHandler(async (req, res) => {
  await mediaService.deleteMedia(req.validated.params.id);
  return res.status(200).json(
    new ApiResponse(200, null, "File archived")
  );
});
