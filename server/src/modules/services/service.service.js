import { Service } from "./service.model.js";
import { SERVICE_STATUS } from "./service.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { validateMediaReferences } from "../media/media.reference.js";
import {
  extractServiceMediaRefs,
  resolveServiceSlug,
  buildServiceUpdateFields,
  mergeServiceData,
  validateServiceForPublishing,
} from "./service.utils.js";
import { FAQ } from "../faqs/faq.model.js";

const MEDIA_FIELDS = "url altText width height format";
const CARD_FIELDS = "title slug shortDescription thumbnail isFeatured order";

const populateServiceMedia = (query) => {
  return query
    .populate("thumbnail", MEDIA_FIELDS)
    .populate("banner.image", MEDIA_FIELDS)
    .populate("banner.mobileImage", MEDIA_FIELDS)
    .populate("overview.image", MEDIA_FIELDS)
    .populate("overview.secondaryImage", MEDIA_FIELDS)
    .populate("applications.items.image", MEDIA_FIELDS)
    .populate("benefits.items.image", MEDIA_FIELDS)
    .populate("gallery.images", MEDIA_FIELDS)
    .populate("highlights.items.image", MEDIA_FIELDS)
    .populate("options.items.image", MEDIA_FIELDS)
    .populate("process.items.image", MEDIA_FIELDS)
    .populate("cta.mobileImage", MEDIA_FIELDS)
    .populate("cta.backgroundImage", MEDIA_FIELDS)
    .populate("seo.ogImage", MEDIA_FIELDS);
};

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const validateUniqueSlug = async (slug, excludeId = null) => {
  const filter = { slug };

  if (excludeId) {
    filter._id = { $ne: excludeId };
  }

  const exists = await Service.exists(filter);

  if (exists) {
    throw new ApiError(409, "Service slug already exists");
  }
};

const validateRelatedServices = async (ids = [], serviceId = null) => {
  const normalizedIds = ids.map((id) => String(id).toLowerCase());

  if (new Set(normalizedIds).size !== normalizedIds.length) {
    throw new ApiError(400, "Duplicate related services are not allowed");
  }

  if (serviceId && normalizedIds.includes(String(serviceId))) {
    throw new ApiError(400, "A service cannot be related to itself");
  }

  if (!normalizedIds.length) return;

  const count = await Service.countDocuments({
    _id: { $in: normalizedIds },
  });

  if (count !== normalizedIds.length) {
    throw new ApiError(400, "One or more related services do not exist");
  }
};

const buildListFilter = (query) => {
  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }

  if (query.isFeatured !== undefined) {
    filter.isFeatured = query.isFeatured;
  }

  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search), "i");

    filter.$or = [
      { title: regex },
      { slug: regex },
      { shortDescription: regex },
    ];
  }

  return filter;
};

const sortOptions = {
  order: { order: 1, _id: 1 },
  newest: { createdAt: -1, _id: -1 },
  oldest: { createdAt: 1, _id: 1 },
  title: { title: 1, _id: 1 },
};

const paginateServices = async (filter, query, fields) => {
  const { page, limit, sort } = query;
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Service.find(filter)
      .select(fields)
      .populate("thumbnail", MEDIA_FIELDS)
      .sort(sortOptions[sort])
      .skip(skip)
      .limit(limit)
      .lean(),
    Service.countDocuments(filter),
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

export const createService = async (data, adminId) => {
  const slug = resolveServiceSlug(data.title, data.slug);

  await validateUniqueSlug(slug);

  const mediaRefs = extractServiceMediaRefs(data);

  await validateMediaReferences(mediaRefs);
  await validateRelatedServices(data.relatedServices);

  const service = await Service.create({
    ...data,
    slug,
    mediaRefs,
    status: SERVICE_STATUS.DRAFT,
    publishedAt: null,
    createdBy: adminId,
    updatedBy: adminId,
  });

  return getServiceById(service._id);
};

export const getAllServices = async (query) => {
  const filter = buildListFilter(query);

  return paginateServices(
    filter,
    query,
    `${CARD_FIELDS} status publishedAt createdAt updatedAt`
  );
};

export const getServiceById = async (id) => {
  const service = await populateServiceMedia(Service.findById(id))
    .populate("relatedServices", "title slug thumbnail status")
    .lean();

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  return service;
};

export const updateService = async (id, data, adminId) => {
  const existingService = await Service.findById(id).lean();

  if (!existingService) {
    throw new ApiError(404, "Service not found");
  }

  const updates = { ...data };

  if (updates.slug !== undefined) {
    updates.slug = resolveServiceSlug(
      updates.title ?? existingService.title,
      updates.slug
    );

    await validateUniqueSlug(updates.slug, id);
  }

  const mergedService = mergeServiceData(existingService, updates);
  const mediaRefs = extractServiceMediaRefs(mergedService);

  await validateMediaReferences(mediaRefs);
  await validateRelatedServices(mergedService.relatedServices, id);

  if (existingService.status === SERVICE_STATUS.PUBLISHED) {
    validateServiceForPublishing(mergedService);
  }

  const updateFields = buildServiceUpdateFields(updates);

  const service = await Service.findOneAndUpdate(
    {
      _id: id,
      updatedAt: existingService.updatedAt,
    },
    {
      $set: {
        ...updateFields,
        mediaRefs,
        updatedBy: adminId,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!service) {
    throw new ApiError(409, "Service was modified. Refresh and try again.");
  }

  return getServiceById(service._id);
};

export const updateServiceStatus = async (id, status, adminId) => {
  const existingService = await Service.findById(id).lean();

  if (!existingService) {
    throw new ApiError(404, "Service not found");
  }

  if (existingService.status === status) {
    return getServiceById(id);
  }

  if (status === SERVICE_STATUS.PUBLISHED) {
    validateServiceForPublishing(existingService);
    await validateMediaReferences(extractServiceMediaRefs(existingService));
    await validateRelatedServices(existingService.relatedServices, id);
  }

  const service = await Service.findOneAndUpdate(
    {
      _id: id,
      updatedAt: existingService.updatedAt,
    },
    {
      $set: {
        status,
        publishedAt:
          status === SERVICE_STATUS.PUBLISHED
            ? new Date()
            : null,
        updatedBy: adminId,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!service) {
    throw new ApiError(409, "Service was modified. Refresh and try again.");
  }

  return getServiceById(service._id);
};

export const updateFeaturedStatus = async (id, isFeatured, adminId) => {
  return updateService(id, { isFeatured }, adminId);
};

export const deleteService = async (id) => {
  const service = await Service.findById(id).lean();

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  if (service.status === SERVICE_STATUS.PUBLISHED) {
    throw new ApiError(409, "Unpublish the service before deleting it");
  }

  const isReferenced = await Service.exists({
    relatedServices: id,
  });

  if (isReferenced) {
    throw new ApiError(409, "Remove this service from related services before deleting it");
  }

  const isFAQReferenced = await FAQ.exists({
    service: id,
  });

  if (isFAQReferenced) {
    throw new ApiError(409, "Remove this service from FAQs before deleting it");
  }

  const deletedService = await Service.findOneAndDelete({
    _id: id,
    updatedAt: service.updatedAt,
    status: SERVICE_STATUS.DRAFT,
  });

  if (!deletedService) {
    throw new ApiError(409, "Service was modified. Refresh and try again.");
  }
};

export const getPublicServices = async (query) => {
  const filter = {
    ...buildListFilter(query),
    status: SERVICE_STATUS.PUBLISHED,
  };

  return paginateServices(filter, query, CARD_FIELDS);
};

export const getPublicServiceBySlug = async (slug) => {
  const service = await populateServiceMedia(
    Service.findOne({
      slug,
      status: SERVICE_STATUS.PUBLISHED,
    }).select("-mediaRefs -createdBy -updatedBy -createdAt")
  )
    .populate({
      path: "relatedServices",
      match: { status: SERVICE_STATUS.PUBLISHED },
      select: CARD_FIELDS,
      populate: {
        path: "thumbnail",
        select: MEDIA_FIELDS,
      },
    })
    .lean();

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  const sectionKeys = [
    "banner",
    "overview",
    "highlights",
    "options",
    "process",
    "applications",
    "benefits",
    "gallery",
    "cta",
  ];

  for (const key of sectionKeys) {
    if (!service[key]?.isVisible) {
      delete service[key];
    } else if (service[key].items) {
      service[key].items = service[key].items.filter(item => item.isVisible !== false);
    }
  }

  if (service.faqSettings?.isVisible === false) service.faqSettings = { isVisible: false };
  return service;
};

export const getIndexableServices = () => Service.find({
  status: SERVICE_STATUS.PUBLISHED, "seo.noIndex": { $ne: true },
}).select("slug updatedAt").lean();
