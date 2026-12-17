import { createHash } from "node:crypto";
import { Enquiry } from "./enquiry.model.js";
import { Service } from "../services/service.model.js";
import { SERVICE_STATUS } from "../services/service.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { ENQUIRY_STATUS, ENQUIRY_LIMITS } from "./enquiry.constants.js";
import {
  generateReferenceNumber,
  buildEnquiryFilter,
  getEnquirySort,
  generateEnquiryCsv,
  isTerminalStatus,
} from "./enquiry.utils.js";

export const createEnquiry = async (data) => {
  const { website, submissionId, ...payload } = data;
  // A retry of the same validated submission must return the original receipt.
  const submissionKey = submissionId
    ? createHash("sha256").update(JSON.stringify([submissionId, payload])).digest("hex")
    : undefined;

  let serviceTitle = "";

  if (payload.service) {
    const service = await Service.findOne({
      _id: payload.service,
      status: SERVICE_STATUS.PUBLISHED,
    }).select("title").lean();

    if (!service) {
      throw new ApiError(400, "Selected service is unavailable");
    }

    serviceTitle = service.title;
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const now = new Date();
      const enquiry = await Enquiry.create({
        ...payload,
        submissionKey,
        referenceNumber: generateReferenceNumber(),
        serviceTitle,
        status: ENQUIRY_STATUS.NEW,
        isRead: false,
        isArchived: false,
        consentAcceptedAt: now,
        statusHistory: [{
          from: null,
          to: ENQUIRY_STATUS.NEW,
          changedBy: null,
          changedAt: now,
        }],
      });

      return {
        referenceNumber: enquiry.referenceNumber,
        submittedAt: enquiry.createdAt,
      };
    } catch (error) {
      if (submissionKey && error.code === 11000 && error.keyPattern?.submissionKey) {
        const original = await Enquiry.findOne({ submissionKey }).select("referenceNumber createdAt").lean();
        if (original) return { referenceNumber: original.referenceNumber, submittedAt: original.createdAt };
      }

      const isReferenceCollision =
        error.code === 11000 && error.keyPattern?.referenceNumber;

      if (!isReferenceCollision) throw error;
    }
  }

  throw new ApiError(503, "Unable to submit enquiry. Please try again.");
};

export const getAllEnquiries = async (query) => {
  const { page, limit, sort } = query;
  const filter = buildEnquiryFilter(query);

  const [items, total] = await Promise.all([
    Enquiry.find(filter)
      .select("-notes -statusHistory")
      .populate("service", "title slug status")
      .sort(getEnquirySort(sort))
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Enquiry.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  };
};

export const getEnquiryById = async (id) => {
  const enquiry = await Enquiry.findById(id)
    .populate("service", "title slug status")
    .populate("notes.createdBy", "name")
    .populate("statusHistory.changedBy", "name")
    .populate("updatedBy", "name")
    .lean();

  if (!enquiry) throw new ApiError(404, "Enquiry not found");
  return enquiry;
};

export const updateEnquiryStatus = async (id, status, adminId) => {
  const existing = await Enquiry.findById(id).lean();

  if (!existing) throw new ApiError(404, "Enquiry not found");
  if (existing.isArchived) {
    throw new ApiError(409, "Restore enquiry before changing its status");
  }
  if (existing.status === status) return getEnquiryById(id);

  if (existing.statusHistory.length >= ENQUIRY_LIMITS.MAX_HISTORY) {
    throw new ApiError(409, "Status history limit reached");
  }

  const updated = await Enquiry.findOneAndUpdate(
    { _id: id, updatedAt: existing.updatedAt, isArchived: false },
    {
      $set: { status, updatedBy: adminId },
      $push: {
        statusHistory: {
          from: existing.status,
          to: status,
          changedBy: adminId,
          changedAt: new Date(),
        },
      },
    },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new ApiError(409, "Enquiry was modified. Refresh and try again.");
  }

  return getEnquiryById(id);
};

export const addEnquiryNote = async (id, message, adminId) => {
  const updated = await Enquiry.findOneAndUpdate(
    {
      _id: id,
      isArchived: false,
      [`notes.${ENQUIRY_LIMITS.MAX_NOTES - 1}`]: { $exists: false },
    },
    {
      $push: { notes: { message, createdBy: adminId, createdAt: new Date() } },
      $set: { updatedBy: adminId },
    },
    { new: true, runValidators: true }
  );

  if (!updated) {
    const exists = await Enquiry.exists({ _id: id });

    if (!exists) throw new ApiError(404, "Enquiry not found");
    throw new ApiError(409, "Enquiry is archived or note limit reached");
  }

  return getEnquiryById(id);
};

export const updateEnquiryRead = async (id, isRead, adminId) => {
  const enquiry = await Enquiry.findByIdAndUpdate(
    id,
    { $set: { isRead, updatedBy: adminId } },
    { new: true, runValidators: true }
  );

  if (!enquiry) throw new ApiError(404, "Enquiry not found");

  return { _id: enquiry._id, isRead: enquiry.isRead };
};

export const updateEnquiryArchive = async (id, isArchived, adminId) => {
  const existing = await Enquiry.findById(id).lean();

  if (!existing) throw new ApiError(404, "Enquiry not found");

  if (isArchived && !isTerminalStatus(existing.status)) {
    throw new ApiError(409, "Only converted or closed enquiries can be archived");
  }

  const updated = await Enquiry.findOneAndUpdate(
    { _id: id, updatedAt: existing.updatedAt },
    { $set: { isArchived, updatedBy: adminId } },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new ApiError(409, "Enquiry was modified. Refresh and try again.");
  }

  return getEnquiryById(id);
};

export const getEnquiryStats = async () => {
  const [grouped, unread, archived, today] = await Promise.all([
    Enquiry.aggregate([
      { $match: { isArchived: false } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Enquiry.countDocuments({ isArchived: false, isRead: false }),
    Enquiry.countDocuments({ isArchived: true }),
    Enquiry.countDocuments({
      createdAt: {
        $gte: new Date(
          Math.floor((Date.now() + 19800000) / 86400000) * 86400000 - 19800000
        ),
      },
    }),
  ]);

  const byStatus = Object.fromEntries(
    Object.values(ENQUIRY_STATUS).map((status) => [status, 0])
  );

  for (const item of grouped) byStatus[item._id] = item.count;

  const total = Object.values(byStatus).reduce((sum, count) => sum + count, 0);

  return { total, unread, archived, today, byStatus };
};

export const exportEnquiries = async (query) => {
  const filter = buildEnquiryFilter(query);

  const items = await Enquiry.find(filter)
    .select(`
      referenceNumber name email phone company serviceTitle departure destination
      tripType travelDate returnDate passengers status source message createdAt
    `)
    .sort(getEnquirySort(query.sort))
    .limit(ENQUIRY_LIMITS.MAX_EXPORT_RECORDS + 1)
    .lean();

  if (items.length > ENQUIRY_LIMITS.MAX_EXPORT_RECORDS) {
    throw new ApiError(400, "Too many records. Apply filters before exporting.");
  }

  return generateEnquiryCsv(items);
};
