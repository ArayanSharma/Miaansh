import * as service from "./enquiry.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const data = await service.createEnquiry(req.body);
  return res.status(201).json(new ApiResponse(201, data, "Enquiry submitted successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAllEnquiries(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "Enquiries fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const data = await service.getEnquiryById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, data, "Enquiry fetched successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const data = await service.updateEnquiryStatus(
    req.validated.params.id,
    req.body.status,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Enquiry status updated successfully"));
});

export const addNote = asyncHandler(async (req, res) => {
  const data = await service.addEnquiryNote(
    req.validated.params.id,
    req.body.message,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Note added successfully"));
});

export const updateRead = asyncHandler(async (req, res) => {
  const data = await service.updateEnquiryRead(
    req.validated.params.id,
    req.body.isRead,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Read status updated successfully"));
});

export const updateArchive = asyncHandler(async (req, res) => {
  const data = await service.updateEnquiryArchive(
    req.validated.params.id,
    req.body.isArchived,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Archive status updated successfully"));
});

export const getStats = asyncHandler(async (req, res) => {
  const data = await service.getEnquiryStats();
  return res.status(200).json(new ApiResponse(200, data, "Enquiry statistics fetched successfully"));
});

export const exportCsv = asyncHandler(async (req, res) => {
  const csv = await service.exportEnquiries(req.validated.query);
  const date = new Date().toISOString().slice(0, 10);

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="enquiries-${date}.csv"`);
  res.setHeader("Cache-Control", "no-store");

  return res.status(200).send("\uFEFF" + csv);
});
