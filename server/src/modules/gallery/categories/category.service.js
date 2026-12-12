import { GalleryCategory } from "./category.model.js";
import { Gallery } from "../gallery.model.js";
import { GALLERY_STATUS } from "../gallery.constants.js";
import { ApiError } from "../../../common/utils/ApiError.js";
import { generateSlug } from "../../../common/utils/generateSlug.js";
import { validateMediaReferences } from "../../media/media.reference.js";

const MEDIA_FIELDS = "url altText width height format";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const sortOptions = {
  order: { order: 1, _id: 1 },
  newest: { createdAt: -1, _id: -1 },
  oldest: { createdAt: 1, _id: 1 },
  title: { name: 1, _id: 1 },
};

const resolveSlug = (name, slug) => {
  const value = slug || generateSlug(name);

  if (!value || value.length > 120 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    throw new ApiError(400, "Invalid category slug");
  }

  if (value === "all") {
    throw new ApiError(400, "All is a reserved filter");
  }

  return value;
};

const validateUniqueSlug = async (slug, excludeId = null) => {
  const filter = { slug };

  if (excludeId) {
    filter._id = { $ne: excludeId };
  }

  const exists = await GalleryCategory.exists(filter);

  if (exists) {
    throw new ApiError(409, "Category slug already exists");
  }
};

const attachImageCounts = async (categories, activeOnly = false) => {
  if (!categories.length) return [];

  const filter = {
    category: { $in: categories.map((item) => item._id) },
  };

  if (activeOnly) {
    filter.status = GALLERY_STATUS.ACTIVE;
  }

  const pipeline = [{ $match: filter }];

  if (activeOnly) {
    pipeline.push(
      {
        $lookup: {
          from: "media",
          localField: "image",
          foreignField: "_id",
          as: "mediaDocument",
        },
      },
      { $match: { "mediaDocument.0": { $exists: true } } }
    );
  }

  pipeline.push({
    $group: { _id: "$category", count: { $sum: 1 } },
  });

  const counts = await Gallery.aggregate(pipeline);
  const countMap = new Map(counts.map((item) => [String(item._id), item.count]));

  return categories.map((category) => ({
    ...category,
    imageCount: countMap.get(String(category._id)) ?? 0,
  }));
};

export const createCategory = async (data, adminId) => {
  const slug = resolveSlug(data.name, data.slug);

  await validateUniqueSlug(slug);

  if (data.coverImage) {
    await validateMediaReferences([data.coverImage]);
  }

  const category = await GalleryCategory.create({
    ...data,
    slug,
    createdBy: adminId,
    updatedBy: adminId,
  });

  return getCategoryById(category._id);
};

export const getAllCategories = async (query) => {
  const { page, limit, search, status, sort } = query;
  const filter = {};

  if (status) filter.status = status;

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { name: regex },
      { slug: regex },
      { description: regex },
    ];
  }

  const [categories, total] = await Promise.all([
    GalleryCategory.find(filter)
      .populate("coverImage", MEDIA_FIELDS)
      .sort(sortOptions[sort])
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    GalleryCategory.countDocuments(filter),
  ]);

  const items = await attachImageCounts(categories);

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

export const getCategoryById = async (id) => {
  const category = await GalleryCategory
    .findById(id)
    .populate("coverImage", MEDIA_FIELDS)
    .lean();

  if (!category) {
    throw new ApiError(404, "Gallery category not found");
  }

  const [result] = await attachImageCounts([category]);
  return result;
};

export const updateCategory = async (id, data, adminId) => {
  const existing = await GalleryCategory.findById(id).lean();

  if (!existing) {
    throw new ApiError(404, "Gallery category not found");
  }

  const updates = { ...data };

  if (updates.slug !== undefined) {
    updates.slug = resolveSlug(updates.name ?? existing.name, updates.slug);
    await validateUniqueSlug(updates.slug, id);
  }

  if (updates.coverImage) {
    await validateMediaReferences([updates.coverImage]);
  }

  const category = await GalleryCategory.findOneAndUpdate(
    { _id: id, updatedAt: existing.updatedAt },
    { $set: { ...updates, updatedBy: adminId } },
    { new: true, runValidators: true }
  );

  if (!category) {
    throw new ApiError(409, "Category was modified. Refresh and try again.");
  }

  return getCategoryById(category._id);
};

export const updateCategoryStatus = async (id, status, adminId) => {
  return updateCategory(id, { status }, adminId);
};

export const deleteCategory = async (id) => {
  const category = await GalleryCategory.findById(id).lean();

  if (!category) {
    throw new ApiError(404, "Gallery category not found");
  }

  if (category.categoryKey) {
    throw new ApiError(409, "Default categories cannot be deleted. Deactivate them instead.");
  }

  const isReferenced = await Gallery.exists({ category: id });

  if (isReferenced) {
    throw new ApiError(409, "Category contains gallery items");
  }

  const deleted = await GalleryCategory.findOneAndDelete({
    _id: id,
    updatedAt: category.updatedAt,
  });

  if (!deleted) {
    throw new ApiError(409, "Category was modified. Refresh and try again.");
  }
};

export const getPublicCategories = async () => {
  const categories = await GalleryCategory.find({ status: GALLERY_STATUS.ACTIVE })
    .select("name slug description coverImage icon order")
    .populate("coverImage", MEDIA_FIELDS)
    .sort({ order: 1, _id: 1 })
    .lean();

  return attachImageCounts(categories, true);
};
