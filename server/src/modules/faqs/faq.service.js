import { FAQ } from "./faq.model.js";
import { FAQ_STATUS, FAQ_SCOPE } from "./faq.constants.js";
import { Service } from "../services/service.model.js";
import { SERVICE_STATUS } from "../services/service.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";

const SERVICE_FIELDS = "title slug status";

const populateService = (query) => query.populate("service", SERVICE_FIELDS);

const escapeRegex = (value = "") => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const validateFaqScope = async (data) => {
  if (data.scope === FAQ_SCOPE.GENERAL) {
    if (data.service) {
      throw new ApiError(400, "General FAQs cannot reference a service");
    }
    return;
  }

  if (!data.service) {
    throw new ApiError(400, "Service is required for service-specific FAQs");
  }

  const service = await Service.findById(data.service)
    .select("_id status")
    .lean();

  if (!service) {
    throw new ApiError(400, "Invalid service reference");
  }
};

const getSort = (sort) => {
  const options = {
    order: { order: 1, _id: 1 },
    newest: { createdAt: -1, _id: -1 },
    oldest: { createdAt: 1, _id: 1 },
  };

  return options[sort] || options.order;
};

export const createFaq = async (data, adminId) => {
  await validateFaqScope(data);

  const faq = await FAQ.create({
    ...data,
    createdBy: adminId,
    updatedBy: adminId,
  });

  return getFaqById(faq._id);
};

export const getAllFaqs = async (query) => {
  const { page, limit, search, status, scope, service, isFeatured, sort } = query;
  const filter = {};

  if (status) filter.status = status;
  if (scope) filter.scope = scope;
  if (service) filter.service = service;
  if (isFeatured !== undefined) filter.isFeatured = isFeatured;

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { question: regex },
      { answer: regex },
    ];
  }

  const [items, total] = await Promise.all([
    populateService(FAQ.find(filter))
      .sort(getSort(sort))
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    FAQ.countDocuments(filter),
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

export const getFaqById = async (id) => {
  const faq = await populateService(FAQ.findById(id)).lean();

  if (!faq) {
    throw new ApiError(404, "FAQ not found");
  }

  return faq;
};

export const updateFaq = async (id, data, adminId) => {
  const existing = await FAQ.findById(id).lean();

  if (!existing) {
    throw new ApiError(404, "FAQ not found");
  }

  const updates = { ...data };

  if (updates.scope === FAQ_SCOPE.GENERAL && updates.service === undefined) {
    updates.service = null;
  }

  const merged = { ...existing, ...updates };
  await validateFaqScope(merged);

  const faq = await populateService(
    FAQ.findOneAndUpdate(
      { _id: id, updatedAt: existing.updatedAt },
      { $set: { ...updates, updatedBy: adminId } },
      { new: true, runValidators: true }
    )
  ).lean();

  if (!faq) {
    throw new ApiError(409, "FAQ was modified. Refresh and try again.");
  }

  return faq;
};

export const updateFaqStatus = async (id, status, adminId) => {
  return updateFaq(id, { status }, adminId);
};

export const updateFaqFeatured = async (id, isFeatured, adminId) => {
  return updateFaq(id, { isFeatured }, adminId);
};

export const deleteFaq = async (id) => {
  const faq = await FAQ.findById(id).lean();

  if (!faq) {
    throw new ApiError(404, "FAQ not found");
  }

  if (faq.status === FAQ_STATUS.ACTIVE) {
    throw new ApiError(409, "Deactivate FAQ before deleting it");
  }

  const deleted = await FAQ.findOneAndDelete({
    _id: id,
    status: FAQ_STATUS.INACTIVE,
    updatedAt: faq.updatedAt,
  });

  if (!deleted) {
    throw new ApiError(409, "FAQ was modified. Refresh and try again.");
  }
};

export const getPublicFaqs = async (query) => {
  const { limit = 10, featuredOnly = false, serviceSlug, includeGeneral = false } = query;

  const filter = { status: FAQ_STATUS.ACTIVE };

  if (featuredOnly) {
    filter.isFeatured = true;
  }

  if (!serviceSlug) {
    filter.scope = FAQ_SCOPE.GENERAL;
    filter.service = null;
  } else {
    const service = await Service.findOne({
      slug: serviceSlug,
      status: SERVICE_STATUS.PUBLISHED,
    })
      .select("_id")
      .lean();

    if (!service) {
      throw new ApiError(404, "Service not found");
    }

    if (includeGeneral) {
      filter.$or = [
        { scope: FAQ_SCOPE.SERVICE, service: service._id },
        { scope: FAQ_SCOPE.GENERAL, service: null },
      ];
    } else {
      filter.scope = FAQ_SCOPE.SERVICE;
      filter.service = service._id;
    }
  }

  return FAQ.find(filter)
    .select("question answer scope isFeatured order")
    .sort({ order: 1, _id: 1 })
    .limit(limit)
    .lean();
};
