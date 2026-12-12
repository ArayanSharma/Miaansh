import { Contact } from "./contact.model.js";
import { CONTACT_STATUS, CONTACT_LIMITS } from "./contact.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import {
  generateContactReference,
  buildContactFilter,
  getContactSort,
  generateContactCsv,
  getTodayStart,
} from "./contact.utils.js";

export const createContact = async (data) => {
  const { website, ...payload } = data;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const now = new Date();
      const contact = await Contact.create({
        ...payload,
        referenceNumber: generateContactReference(),
        status: CONTACT_STATUS.NEW,
        isRead: false,
        isArchived: false,
        consentAcceptedAt: now,
        statusHistory: [{
          from: null,
          to: CONTACT_STATUS.NEW,
          changedBy: null,
          changedAt: now,
        }],
      });

      return {
        referenceNumber: contact.referenceNumber,
        submittedAt: contact.createdAt,
      };
    } catch (error) {
      const isReferenceCollision =
        error.code === 11000 && error.keyPattern?.referenceNumber;

      if (!isReferenceCollision) throw error;
    }
  }

  throw new ApiError(503, "Unable to submit message. Please try again.");
};

export const getAllContacts = async (query) => {
  const { page, limit, sort } = query;
  const filter = buildContactFilter(query);

  const [items, total] = await Promise.all([
    Contact.find(filter)
      .select("-notes -statusHistory")
      .sort(getContactSort(sort))
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Contact.countDocuments(filter),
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

export const getContactById = async (id) => {
  const contact = await Contact.findById(id)
    .populate("notes.createdBy", "name")
    .populate("statusHistory.changedBy", "name")
    .populate("updatedBy", "name")
    .lean();

  if (!contact) throw new ApiError(404, "Contact message not found");
  return contact;
};

export const updateContactStatus = async (id, status, adminId) => {
  const existing = await Contact.findById(id).lean();

  if (!existing) throw new ApiError(404, "Contact message not found");
  if (existing.isArchived) {
    throw new ApiError(409, "Restore contact before changing status");
  }
  if (existing.status === status) return getContactById(id);

  if (existing.statusHistory.length >= CONTACT_LIMITS.MAX_HISTORY) {
    throw new ApiError(409, "Status history limit reached");
  }

  const updated = await Contact.findOneAndUpdate(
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
    throw new ApiError(409, "Contact was modified. Refresh and try again.");
  }

  return getContactById(id);
};

export const addContactNote = async (id, message, adminId) => {
  const updated = await Contact.findOneAndUpdate(
    {
      _id: id,
      isArchived: false,
      [`notes.${CONTACT_LIMITS.MAX_NOTES - 1}`]: { $exists: false },
    },
    {
      $push: { notes: { message, createdBy: adminId, createdAt: new Date() } },
      $set: { updatedBy: adminId },
    },
    { new: true, runValidators: true }
  );

  if (!updated) {
    const exists = await Contact.exists({ _id: id });

    if (!exists) throw new ApiError(404, "Contact message not found");
    throw new ApiError(409, "Contact is archived or note limit reached");
  }

  return getContactById(id);
};

export const updateContactRead = async (id, isRead, adminId) => {
  const contact = await Contact.findByIdAndUpdate(
    id,
    { $set: { isRead, updatedBy: adminId } },
    { new: true, runValidators: true }
  );

  if (!contact) throw new ApiError(404, "Contact message not found");

  return { _id: contact._id, isRead: contact.isRead };
};

export const updateContactArchive = async (id, isArchived, adminId) => {
  const existing = await Contact.findById(id).lean();

  if (!existing) throw new ApiError(404, "Contact message not found");

  if (isArchived && existing.status !== CONTACT_STATUS.CLOSED) {
    throw new ApiError(409, "Only closed contact messages can be archived");
  }

  const updated = await Contact.findOneAndUpdate(
    { _id: id, updatedAt: existing.updatedAt },
    { $set: { isArchived, updatedBy: adminId } },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new ApiError(409, "Contact was modified. Refresh and try again.");
  }

  return getContactById(id);
};

export const getContactStats = async () => {
  const [grouped, unread, archived, today] = await Promise.all([
    Contact.aggregate([
      { $match: { isArchived: false } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Contact.countDocuments({ isArchived: false, isRead: false }),
    Contact.countDocuments({ isArchived: true }),
    Contact.countDocuments({ createdAt: { $gte: getTodayStart() } }),
  ]);

  const byStatus = Object.fromEntries(
    Object.values(CONTACT_STATUS).map((status) => [status, 0])
  );

  for (const item of grouped) byStatus[item._id] = item.count;

  const total = Object.values(byStatus).reduce((sum, count) => sum + count, 0);

  return { total, unread, archived, today, byStatus };
};

export const exportContacts = async (query) => {
  const filter = buildContactFilter(query);

  const items = await Contact.find(filter)
    .select(`
      referenceNumber name email phone subject message status source
      isRead isArchived createdAt
    `)
    .sort(getContactSort(query.sort))
    .limit(CONTACT_LIMITS.MAX_EXPORT_RECORDS + 1)
    .lean();

  if (items.length > CONTACT_LIMITS.MAX_EXPORT_RECORDS) {
    throw new ApiError(400, "Too many records. Apply filters before exporting.");
  }

  return generateContactCsv(items);
};
