import { webOrigins } from "../../config/env.js";
import * as serviceService from "./service.service.js";

import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const service = await serviceService.createService(req.body, req.admin._id);

  return res.status(201).json(
    new ApiResponse(201, service, "Service created successfully")
  );
});

export const getAll = asyncHandler(async (req, res) => {
  const result = await serviceService.getAllServices(req.validated.query);

  return res.status(200).json(
    new ApiResponse(200, result, "Services fetched successfully")
  );
});

export const getById = asyncHandler(async (req, res) => {
  const service = await serviceService.getServiceById(req.validated.params.id);

  return res.status(200).json(
    new ApiResponse(200, service, "Service fetched successfully")
  );
});

export const update = asyncHandler(async (req, res) => {
  const service = await serviceService.updateService(
    req.validated.params.id,
    req.body,
    req.admin._id
  );

  return res.status(200).json(
    new ApiResponse(200, service, "Service updated successfully")
  );
});

export const updateStatus = asyncHandler(async (req, res) => {
  const service = await serviceService.updateServiceStatus(
    req.validated.params.id,
    req.body.status,
    req.admin._id
  );

  return res.status(200).json(
    new ApiResponse(200, service, "Service status updated successfully")
  );
});

export const updateFeatured = asyncHandler(async (req, res) => {
  const service = await serviceService.updateFeaturedStatus(
    req.validated.params.id,
    req.body.isFeatured,
    req.admin._id
  );

  return res.status(200).json(
    new ApiResponse(200, service, "Featured status updated successfully")
  );
});

export const remove = asyncHandler(async (req, res) => {
  await serviceService.deleteService(req.validated.params.id);

  return res.status(200).json(
    new ApiResponse(200, null, "Service deleted successfully")
  );
});

export const getPublic = asyncHandler(async (req, res) => {
  const result = await serviceService.getPublicServices(req.validated.query);

  return res.status(200).json(
    new ApiResponse(200, result, "Services fetched successfully")
  );
});

export const getPublicBySlug = asyncHandler(async (req, res) => {
  const service = await serviceService.getPublicServiceBySlug(
    req.validated.params.slug
  );

  return res.status(200).json(
    new ApiResponse(200, service, "Service fetched successfully")
  );
});

export const sitemap = asyncHandler(async (req, res) => {
  const services = await serviceService.getIndexableServices();
  const entries = services.map(({ slug, updatedAt }) => {
    const loc = new URL("/services/" + encodeURIComponent(slug), webOrigins.client);
    const modified = updatedAt ? "<lastmod>" + updatedAt.toISOString() + "</lastmod>" : "";
    return "<url><loc>" + loc.href + "</loc>" + modified + "</url>";
  });
  res.type("application/xml").send(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    entries.join("") + "</urlset>"
  );
});
