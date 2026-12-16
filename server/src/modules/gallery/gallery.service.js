import mongoose from "mongoose";

import { Gallery } from "./gallery.model.js";
import { GalleryCategory } from "./categories/category.model.js";
import { Media } from "../media/media.model.js";
import { GALLERY_STATUS } from "./gallery.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { validateMediaReferences } from "../media/media.reference.js";

const MEDIA_FIELDS = "url altText width height format";
const CATEGORY_FIELDS = "name slug status order";

const sortOptions = {
  order: { order: 1, _id: 1 },
  newest: { createdAt: -1, _id: -1 },
  oldest: { createdAt: 1, _id: 1 },
  title: { title: 1, _id: 1 },
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const populateGallery = (query) => {
  return query
    .populate("image", MEDIA_FIELDS)
    .populate("category", CATEGORY_FIELDS);
};

const validateCategoryReferences = async (ids) => {
  const uniqueIds = [
    ...new Set(ids.filter(Boolean).map((id) => String(id).toLowerCase())),
  ];

  if (!uniqueIds.length) return;

  const count = await GalleryCategory.countDocuments({
    _id: { $in: uniqueIds },
  });

  if (count !== uniqueIds.length) {
    throw new ApiError(400, "One or more gallery categories do not exist");
  }
};

const validateDuplicateImage = async (image, category, excludeId = null) => {
  const filter = { image, category };

  if (excludeId) {
    filter._id = { $ne: excludeId };
  }

  const exists = await Gallery.exists(filter);

  if (exists) {
    throw new ApiError(409, "Image already exists in this category");
  }
};

const buildListFilter = (query) => {
  const filter = {};

  if (query.status) filter.status = query.status;
  if (query.category) filter.category = query.category;
  if (query.isFeatured !== undefined) filter.isFeatured = query.isFeatured;

  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search), "i");
    filter.$or = [
      { title: regex },
      { description: regex },
      { location: regex },
      { altText: regex },
    ];
  }

  return filter;
};

const paginateGallery = async (filter, query, fields = "") => {
  const { page, limit, sort } = query;

  const [items, total] = await Promise.all([
    populateGallery(Gallery.find(filter).select(fields))
      .sort(sortOptions[sort])
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Gallery.countDocuments(filter),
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

export const createGallery = async (data, adminId) => {
  await validateMediaReferences([data.image]);
  await validateCategoryReferences([data.category]);
  await validateDuplicateImage(data.image, data.category);

  const item = await Gallery.create({
    ...data,
    createdBy: adminId,
    updatedBy: adminId,
  });

  return getGalleryById(item._id);
};

export const bulkCreateGallery = async (items, adminId) => {
  const mediaIds = [...new Set(items.map((item) => String(item.image).toLowerCase()))];
  const categoryIds = [...new Set(items.map((item) => String(item.category).toLowerCase()))];

  await validateMediaReferences(mediaIds);
  await validateCategoryReferences(categoryIds);

  const combinations = items.map((item) => ({
    image: item.image,
    category: item.category,
  }));

  const seen = new Set();
  for (const item of items) {
    const key = `${item.category}:${item.image}`;
    if (seen.has(key)) {
      throw new ApiError(400, "Duplicate image in the same category");
    }
    seen.add(key);
  }

  const duplicates = await Gallery.find({ $or: combinations }).select("image category").lean();

  if (duplicates.length) {
    throw new ApiError(409, "One or more images already exist in their categories");
  }

  const documents = items.map((item) => ({
    ...item,
    createdBy: adminId,
    updatedBy: adminId,
  }));

  const session = await mongoose.startSession();
  let insertedIds = [];

  try {
    await session.withTransaction(async () => {
      const inserted = await Gallery.insertMany(documents, {
        ordered: true,
        session,
      });
      insertedIds = inserted.map((item) => item._id);
    });
  } finally {
    await session.endSession();
  }

  const created = await populateGallery(
    Gallery.find({ _id: { $in: insertedIds } })
  ).lean();

  const itemMap = new Map(created.map((item) => [String(item._id), item]));

  return {
    count: created.length,
    items: insertedIds.map((id) => itemMap.get(String(id))).filter(Boolean),
  };
};

export const getAllGallery = async (query) => {
  return paginateGallery(buildListFilter(query), query);
};

export const getGalleryById = async (id) => {
  const item = await populateGallery(Gallery.findById(id)).lean();

  if (!item) {
    throw new ApiError(404, "Gallery item not found");
  }

  return item;
};

export const updateGallery = async (id, data, adminId) => {
  const existing = await Gallery.findById(id).lean();

  if (!existing) {
    throw new ApiError(404, "Gallery item not found");
  }

  const image = data.image ?? existing.image;
  const category = data.category ?? existing.category;

  await validateMediaReferences([String(image)]);
  await validateCategoryReferences([category]);
  await validateDuplicateImage(image, category, id);

  const item = await Gallery.findOneAndUpdate(
    { _id: id, updatedAt: existing.updatedAt },
    { $set: { ...data, updatedBy: adminId } },
    { new: true, runValidators: true }
  );

  if (!item) {
    throw new ApiError(409, "Gallery item was modified. Refresh and try again.");
  }

  return getGalleryById(item._id);
};

export const updateGalleryStatus = async (id, status, adminId) => {
  return updateGallery(id, { status }, adminId);
};

export const updateGalleryFeatured = async (id, isFeatured, adminId) => {
  return updateGallery(id, { isFeatured }, adminId);
};

export const deleteGallery = async (id) => {
  const item = await Gallery.findById(id).lean();

  if (!item) {
    throw new ApiError(404, "Gallery item not found");
  }

  if (item.status === GALLERY_STATUS.ACTIVE) {
    throw new ApiError(409, "Deactivate the gallery item before deleting it");
  }

  const deleted = await Gallery.findOneAndDelete({
    _id: id,
    status: GALLERY_STATUS.INACTIVE,
    updatedAt: item.updatedAt,
  });

  if (!deleted) {
    throw new ApiError(409, "Gallery item was modified. Refresh and try again.");
  }
};

const buildPublicPipeline = (filter, categorySlug) => {
  const categoryMatch = {
    "category.status": GALLERY_STATUS.ACTIVE,
  };

  if (categorySlug && categorySlug !== "all") {
    categoryMatch["category.slug"] = categorySlug;
  }

  return [
    {
      $match: {
        ...filter,
        status: GALLERY_STATUS.ACTIVE,
      },
    },
    {
      $lookup: {
        from: GalleryCategory.collection.name,
        localField: "category",
        foreignField: "_id",
        as: "category",
      },
    },
    { $unwind: "$category" },
    { $match: categoryMatch },
    {
      $lookup: {
        from: Media.collection.name,
        localField: "image",
        foreignField: "_id",
        as: "image",
      },
    },
    { $unwind: "$image" },
    { $match: { "image.url": { $type: "string", $ne: "" }, "image.resourceType": "image" } },
  ];
};

const publicProjection = {
  title: 1,
  description: 1,
  altText: 1,
  location: 1,
  eventDate: 1,
  isFeatured: 1,
  order: 1,
  "image._id": 1,
  "image.url": 1,
  "image.altText": 1,
  "image.width": 1,
  "image.height": 1,
  "image.format": 1,
  "category._id": 1,
  "category.name": 1,
  "category.slug": 1,
};

export const getPublicGallery = async (query) => {
  const { category, page, limit, sort, ...otherFilters } = query;
  const filter = buildListFilter(otherFilters);
  const pipeline = buildPublicPipeline(filter, category);

  const [result] = await Gallery.aggregate([
    ...pipeline,
    {
      $facet: {
        items: [
          { $sort: sortOptions[sort] },
          { $skip: (page - 1) * limit },
          { $limit: limit },
          { $project: publicProjection },
        ],
        metadata: [{ $count: "total" }],
      },
    },
  ]);

  const total = result?.metadata?.[0]?.total ?? 0;

  return {
    items: result?.items ?? [],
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

export const getPublicGalleryById = async (id) => {
  const objectId = new mongoose.Types.ObjectId(id);

  const [item] = await Gallery.aggregate([
    ...buildPublicPipeline({ _id: objectId }),
    { $project: publicProjection },
    { $limit: 1 },
  ]);

  if (!item) {
    throw new ApiError(404, "Gallery item not found");
  }

  return item;
};
