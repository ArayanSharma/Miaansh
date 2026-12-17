import { escapeRegex } from "../../../common/utils/textEscaping.js";
import { BlogCategory } from "./category.model.js";
import { Blog } from "../blog.model.js";
import { BLOG_STATUS, BLOG_CATEGORY_STATUS, RESERVED_CATEGORY_SLUGS } from "../blog.constants.js";
import { ApiError } from "../../../common/utils/ApiError.js";
import { generateSlug } from "../../../common/utils/generateSlug.js";
import { validateMediaReferences } from "../../media/media.reference.js";

const MEDIA_FIELDS = "url altText width height format";

const resolveSlug = (name, slug) => {
  const value = slug || generateSlug(name);

  if (
    !value ||
    value.length > 120 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ||
    RESERVED_CATEGORY_SLUGS.includes(value)
  ) {
    throw new ApiError(400, "Invalid category slug");
  }

  return value;
};

const validateUniqueSlug = async (slug, excludeId = null) => {
  const filter = { slug };

  if (excludeId) {
    filter._id = { $ne: excludeId };
  }

  if (await BlogCategory.exists(filter)) {
    throw new ApiError(409, "Category slug already exists");
  }
};

const attachBlogCounts = async (categories, publishedOnly = false) => {
  if (!categories.length) return [];

  const filter = { category: { $in: categories.map((item) => item._id) } };

  if (publishedOnly) {
    filter.status = BLOG_STATUS.PUBLISHED;
  }

  const counts = await Blog.aggregate([
    { $match: filter },
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ]);

  const countMap = new Map(counts.map((item) => [String(item._id), item.count]));

  return categories.map((category) => ({
    ...category,
    blogCount: countMap.get(String(category._id)) ?? 0,
  }));
};

export const createCategory = async (data, adminId) => {
  const slug = resolveSlug(data.name, data.slug);
  await validateUniqueSlug(slug);
  await validateMediaReferences([data.coverImage]);

  const category = await BlogCategory.create({
    ...data,
    slug,
    createdBy: adminId,
    updatedBy: adminId,
  });

  return getCategoryById(category._id);
};

export const getAllCategories = async (query) => {
  const { page, limit, search, status } = query;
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
    BlogCategory.find(filter)
      .populate("coverImage", MEDIA_FIELDS)
      .sort({ order: 1, _id: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    BlogCategory.countDocuments(filter),
  ]);

  return {
    items: await attachBlogCounts(categories),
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
  const category = await BlogCategory.findById(id)
    .populate("coverImage", MEDIA_FIELDS)
    .lean();

  if (!category) {
    throw new ApiError(404, "Blog category not found");
  }

  const [result] = await attachBlogCounts([category]);
  return result;
};

export const updateCategory = async (id, data, adminId) => {
  const existing = await BlogCategory.findById(id).lean();

  if (!existing) {
    throw new ApiError(404, "Blog category not found");
  }

  const updates = { ...data };

  if (updates.slug !== undefined) {
    updates.slug = resolveSlug(updates.name ?? existing.name, updates.slug);
    await validateUniqueSlug(updates.slug, id);
  }

  await validateMediaReferences([updates.coverImage]);

  const category = await BlogCategory.findOneAndUpdate(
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
  const category = await BlogCategory.findById(id).lean();

  if (!category) {
    throw new ApiError(404, "Blog category not found");
  }

  if (await Blog.exists({ category: id })) {
    throw new ApiError(409, "Category contains blogs");
  }

  const deleted = await BlogCategory.findOneAndDelete({
    _id: id,
    updatedAt: category.updatedAt,
  });

  if (!deleted) {
    throw new ApiError(409, "Category was modified. Refresh and try again.");
  }
};

export const getPublicCategories = async () => {
  const categories = await BlogCategory.find({
    status: BLOG_CATEGORY_STATUS.ACTIVE,
  })
    .select("name slug description coverImage order")
    .populate("coverImage", MEDIA_FIELDS)
    .sort({ order: 1, _id: 1 })
    .lean();

  return attachBlogCounts(categories, true);
};
