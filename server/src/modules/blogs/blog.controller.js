import { webOrigins } from "../../config/env.js";
import * as service from "./blog.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const data = await service.createBlog(req.body, req.admin._id);
  return res.status(201).json(new ApiResponse(201, data, "Blog created successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAllBlogs(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "Blogs fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const data = await service.getBlogById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, data, "Blog fetched successfully"));
});

export const update = asyncHandler(async (req, res) => {
  const data = await service.updateBlog(req.validated.params.id, req.body, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "Blog updated successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const data = await service.updateBlogStatus(req.validated.params.id, req.body.status, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "Blog status updated successfully"));
});

export const updateFeatured = asyncHandler(async (req, res) => {
  const data = await service.updateBlogFeatured(req.validated.params.id, req.body.isFeatured, req.admin._id);
  return res.status(200).json(new ApiResponse(200, data, "Blog featured status updated successfully"));
});

export const remove = asyncHandler(async (req, res) => {
  await service.deleteBlog(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, null, "Blog deleted successfully"));
});

export const getPublic = asyncHandler(async (req, res) => {
  const data = await service.getPublicBlogs(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "Blogs fetched successfully"));
});

export const getPublicBySlug = asyncHandler(async (req, res) => {
  const data = await service.getPublicBlogBySlug(req.validated.params.slug);
  return res.status(200).json(new ApiResponse(200, data, "Blog fetched successfully"));
});

export const getRelated = asyncHandler(async (req, res) => {
  const data = await service.getRelatedBlogs(
    req.validated.params.slug,
    req.validated.query.limit
  );
  return res.status(200).json(new ApiResponse(200, data, "Related blogs fetched successfully"));
});

export const sitemap = asyncHandler(async (req, res) => {
  const posts = await service.getIndexableBlogs();
  const entries = posts.map(({ slug, updatedAt }) => {
    const loc = new URL("/blogs/" + encodeURIComponent(slug), webOrigins.client);
    const modified = updatedAt ? "<lastmod>" + updatedAt.toISOString() + "</lastmod>" : "";
    return "<url><loc>" + loc.href + "</loc>" + modified + "</url>";
  });
  res.type("application/xml").send(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    entries.join("") + "</urlset>"
  );
});
