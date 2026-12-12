import * as service from "./testimonial.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const data = await service.createTestimonial(req.body, req.admin._id);
  return res.status(201).json(new ApiResponse(201, data, "Testimonial created successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAllTestimonials(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "Testimonials fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const data = await service.getTestimonialById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, data, "Testimonial fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const data = await service.updateTestimonial(
    req.validated.params.id,
    req.body,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Testimonial updated successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const data = await service.updateTestimonialStatus(
    req.validated.params.id,
    req.body.status,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Testimonial status updated successfully"));
});

export const updateFeatured = asyncHandler(async (req, res) => {
  const data = await service.updateTestimonialFeatured(
    req.validated.params.id,
    req.body.isFeatured,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Featured status updated successfully"));
});

export const remove = asyncHandler(async (req, res) => {
  await service.deleteTestimonial(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, null, "Testimonial deleted successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const data = await service.getPublicTestimonials(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "Testimonials fetched successfully"));
});
