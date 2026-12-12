import * as service from "./contact.service.js";
import { ApiResponse } from "../../common/utils/ApiResponse.js";
import { asyncHandler } from "../../common/utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  const data = await service.createContact(req.body);
  return res.status(201).json(new ApiResponse(201, data, "Message submitted successfully"));
});

export const getAll = asyncHandler(async (req, res) => {
  const data = await service.getAllContacts(req.validated.query);
  return res.status(200).json(new ApiResponse(200, data, "Contacts fetched successfully"));
});

export const getById = asyncHandler(async (req, res) => {
  const data = await service.getContactById(req.validated.params.id);
  return res.status(200).json(new ApiResponse(200, data, "Contact fetched successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const data = await service.updateContactStatus(
    req.validated.params.id,
    req.body.status,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Contact status updated successfully"));
});

export const addNote = asyncHandler(async (req, res) => {
  const data = await service.addContactNote(
    req.validated.params.id,
    req.body.message,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Note added successfully"));
});

export const updateRead = asyncHandler(async (req, res) => {
  const data = await service.updateContactRead(
    req.validated.params.id,
    req.body.isRead,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Read status updated successfully"));
});

export const updateArchive = asyncHandler(async (req, res) => {
  const data = await service.updateContactArchive(
    req.validated.params.id,
    req.body.isArchived,
    req.admin._id
  );
  return res.status(200).json(new ApiResponse(200, data, "Archive status updated successfully"));
});

export const getStats = asyncHandler(async (req, res) => {
  const data = await service.getContactStats();
  return res.status(200).json(new ApiResponse(200, data, "Contact statistics fetched successfully"));
});

export const exportCsv = asyncHandler(async (req, res) => {
  const csv = await service.exportContacts(req.validated.query);
  const date = new Date().toISOString().slice(0, 10);

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="contacts-${date}.csv"`);
  res.setHeader("Cache-Control", "no-store");

  return res.status(200).send("\uFEFF" + csv);
});
